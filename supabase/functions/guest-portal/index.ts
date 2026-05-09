import { createClient } from "https://esm.sh/@supabase/supabase-js@2.49.4";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" },
  });

const admin = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
);

type Guest = {
  id: string;
  first_name: string;
  last_name: string;
  email: string | null;
  phone: string | null;
  group_name: string | null;
  is_primary_contact: boolean;
  guest_type: string;
  invited_to_ceremony: boolean;
  invited_to_reception: boolean;
  max_additional_guests: number;
};

async function fetchHouseholdByGroup(group_name: string): Promise<Guest[] | null> {
  const { data } = await admin
    .from("guests")
    .select(
      "id, first_name, last_name, email, phone, group_name, is_primary_contact, guest_type, invited_to_ceremony, invited_to_reception, max_additional_guests",
    )
    .eq("group_name", group_name);
  return data && data.length > 0 ? (data as Guest[]) : null;
}

function sanitizeMembers(members: Guest[]) {
  // Strip phone/email from non-primary members; keep only primary email
  const primary = members.find((g) => g.is_primary_contact) || members[0];
  return {
    members: members.map((g) => ({
      id: g.id,
      first_name: g.first_name,
      last_name: g.last_name,
      group_name: g.group_name,
      is_primary_contact: g.is_primary_contact,
      guest_type: g.guest_type,
      invited_to_ceremony: g.invited_to_ceremony,
      invited_to_reception: g.invited_to_reception,
      max_additional_guests: g.max_additional_guests || 0,
    })),
    primary_email: primary.email ?? null,
  };
}

async function lookup(body: { mode: string; value: string }) {
  const value = (body.value || "").trim();
  if (!value) return json({ error: "Missing value" }, 400);

  if (body.mode === "phone") {
    const trimmed = value.replace(/\s+/g, "");
    const withCode = trimmed.startsWith("+")
      ? trimmed
      : `+44${trimmed.replace(/^0+/, "")}`;
    const { data } = await admin
      .from("guests")
      .select("group_name, id")
      .or(
        `phone.eq.${withCode},phone.eq.${trimmed},phone.eq.+44${trimmed}`,
      );
    if (!data || data.length === 0) return json({ error: "not_found" }, 404);
    const groupName = data[0].group_name;
    if (!groupName) {
      // Single guest, no group; return only this one
      const single = await admin
        .from("guests")
        .select(
          "id, first_name, last_name, email, phone, group_name, is_primary_contact, guest_type, invited_to_ceremony, invited_to_reception, max_additional_guests",
        )
        .eq("id", data[0].id);
      if (!single.data || single.data.length === 0) {
        return json({ error: "not_found" }, 404);
      }
      return json(sanitizeMembers(single.data as Guest[]));
    }
    const members = await fetchHouseholdByGroup(groupName);
    if (!members) return json({ error: "not_found" }, 404);
    return json(sanitizeMembers(members));
  }

  // name mode
  const query = value;
  // exact group_name match first
  const byGroup = await admin
    .from("guests")
    .select(
      "id, first_name, last_name, email, phone, group_name, is_primary_contact, guest_type, invited_to_ceremony, invited_to_reception, max_additional_guests",
    )
    .ilike("group_name", query);
  if (byGroup.data && byGroup.data.length > 0) {
    return json(sanitizeMembers(byGroup.data as Guest[]));
  }

  const parts = query.split(/\s+/);
  let results: Guest[] = [];
  if (parts.length >= 2) {
    const { data } = await admin
      .from("guests")
      .select(
        "id, first_name, last_name, email, phone, group_name, is_primary_contact, guest_type, invited_to_ceremony, invited_to_reception, max_additional_guests",
      )
      .ilike("first_name", parts[0])
      .ilike("last_name", parts.slice(1).join(" "));
    results = (data as Guest[]) || [];
  } else {
    const { data } = await admin
      .from("guests")
      .select(
        "id, first_name, last_name, email, phone, group_name, is_primary_contact, guest_type, invited_to_ceremony, invited_to_reception, max_additional_guests",
      )
      .or(`first_name.ilike.${parts[0]},last_name.ilike.${parts[0]}`);
    results = (data as Guest[]) || [];
    if (results.length > 1) {
      const groups = new Set(results.map((r) => r.group_name || r.id));
      if (groups.size > 1) return json({ error: "ambiguous" }, 409);
    }
  }
  if (results.length === 0) return json({ error: "not_found" }, 404);

  const groupName = results[0].group_name;
  if (groupName) {
    const members = await fetchHouseholdByGroup(groupName);
    if (members) return json(sanitizeMembers(members));
  }
  return json(sanitizeMembers(results));
}

async function loadRsvp(body: { household_name: string }) {
  const householdName = (body.household_name || "").trim();
  if (!householdName) return json({ error: "Missing household_name" }, 400);

  // Verify the householdName actually corresponds to a real group
  const { data: groupCheck } = await admin
    .from("guests")
    .select("id")
    .eq("group_name", householdName)
    .limit(1);
  if (!groupCheck || groupCheck.length === 0) {
    // Allow single-guest households where householdName == "first last"
    const parts = householdName.split(/\s+/);
    if (parts.length < 2) return json({ error: "invalid_household" }, 403);
    const { data: solo } = await admin
      .from("guests")
      .select("id")
      .ilike("first_name", parts[0])
      .ilike("last_name", parts.slice(1).join(" "))
      .limit(1);
    if (!solo || solo.length === 0) {
      return json({ error: "invalid_household" }, 403);
    }
  }

  const { data: rsvps } = await admin
    .from("rsvps")
    .select("*")
    .eq("first_name", householdName)
    .order("submitted_at", { ascending: false })
    .limit(1);
  if (!rsvps || rsvps.length === 0) return json({ rsvp: null, members: [] });

  const rsvp = rsvps[0];
  const { data: members } = await admin
    .from("rsvp_members")
    .select("*")
    .eq("rsvp_id", rsvp.id);

  return json({ rsvp, members: members || [] });
}

type SubmitMember = {
  guest_id: string | null;
  name: string;
  corrected_name?: string | null;
  attending_ceremony?: string | null;
  attending_reception?: string | null;
  dietary_restrictions?: string | null;
  is_additional: boolean;
  owner_guest_id?: string | null;
};

async function submitRsvp(body: {
  household_name: string;
  email: string;
  phone?: string | null;
  notes?: string | null;
  members: SubmitMember[];
}) {
  const householdName = (body.household_name || "").trim();
  if (!householdName) return json({ error: "Missing household_name" }, 400);
  if (!body.email || !/^\S+@\S+\.\S+$/.test(body.email)) {
    return json({ error: "invalid_email" }, 400);
  }
  if (!Array.isArray(body.members) || body.members.length === 0) {
    return json({ error: "no_members" }, 400);
  }

  // Resolve the household guests for this household name
  let household: Guest[] = [];
  const { data: byGroup } = await admin
    .from("guests")
    .select(
      "id, first_name, last_name, email, phone, group_name, is_primary_contact, guest_type, invited_to_ceremony, invited_to_reception, max_additional_guests",
    )
    .eq("group_name", householdName);
  if (byGroup && byGroup.length > 0) {
    household = byGroup as Guest[];
  } else {
    const parts = householdName.split(/\s+/);
    if (parts.length >= 2) {
      const { data: solo } = await admin
        .from("guests")
        .select(
          "id, first_name, last_name, email, phone, group_name, is_primary_contact, guest_type, invited_to_ceremony, invited_to_reception, max_additional_guests",
        )
        .ilike("first_name", parts[0])
        .ilike("last_name", parts.slice(1).join(" "));
      household = (solo as Guest[]) || [];
    }
  }
  if (household.length === 0) {
    return json({ error: "invalid_household" }, 403);
  }

  const householdIds = new Set(household.map((g) => g.id));
  const maxAdditionalByOwner = new Map<string, number>(
    household.map((g) => [g.id, g.max_additional_guests || 0]),
  );

  // Validate each member
  const additionalCountByOwner = new Map<string, number>();
  for (const m of body.members) {
    if (!m.is_additional) {
      if (!m.guest_id || !householdIds.has(m.guest_id)) {
        return json({ error: "invalid_member" }, 400);
      }
    } else {
      if (!m.owner_guest_id || !householdIds.has(m.owner_guest_id)) {
        return json({ error: "invalid_owner" }, 400);
      }
      if (!m.name || !m.name.trim()) {
        return json({ error: "missing_name" }, 400);
      }
      const c = (additionalCountByOwner.get(m.owner_guest_id) || 0) + 1;
      additionalCountByOwner.set(m.owner_guest_id, c);
      if (c > (maxAdditionalByOwner.get(m.owner_guest_id) || 0)) {
        return json({ error: "too_many_additional" }, 400);
      }
    }
  }

  const attendingCount = body.members.filter(
    (m) =>
      m.attending_ceremony === "Attending" ||
      m.attending_reception === "Attending",
  ).length;
  const anyCeremony = body.members.some(
    (m) => m.attending_ceremony === "Attending",
  );
  const anyReception = body.members.some(
    (m) => m.attending_reception === "Attending",
  );

  // Find existing RSVP for this household
  const { data: existing } = await admin
    .from("rsvps")
    .select("id")
    .eq("first_name", householdName)
    .order("submitted_at", { ascending: false })
    .limit(1);

  let rsvpId: string;
  if (existing && existing.length > 0) {
    rsvpId = existing[0].id;
    const { error } = await admin
      .from("rsvps")
      .update({
        email: body.email,
        phone: body.phone || null,
        guest_count: attendingCount,
        attending_ceremony: anyCeremony ? "Attending" : "Not Attending",
        attending_reception: anyReception ? "Attending" : "Not Attending",
        notes: body.notes || "",
      })
      .eq("id", rsvpId);
    if (error) return json({ error: error.message }, 500);
    await admin.from("rsvp_members").delete().eq("rsvp_id", rsvpId);
  } else {
    const { data: inserted, error } = await admin
      .from("rsvps")
      .insert({
        first_name: householdName,
        last_name: "",
        email: body.email,
        phone: body.phone || null,
        guest_count: attendingCount,
        attending_ceremony: anyCeremony ? "Attending" : "Not Attending",
        attending_reception: anyReception ? "Attending" : "Not Attending",
        notes: body.notes || "",
      })
      .select()
      .single();
    if (error || !inserted) return json({ error: error?.message }, 500);
    rsvpId = inserted.id;
  }

  const memberRows = body.members.map((m) => ({
    rsvp_id: rsvpId,
    guest_id: m.is_additional ? null : m.guest_id,
    name: (m.corrected_name?.trim() || m.name).slice(0, 200),
    corrected_name: m.corrected_name?.trim() || null,
    attending_ceremony: m.attending_ceremony || null,
    attending_reception: m.attending_reception || null,
    dietary_restrictions: (m.dietary_restrictions || "").slice(0, 500) || null,
    owner_guest_id: m.is_additional ? m.owner_guest_id || null : null,
  }));
  const { error: insErr } = await admin.from("rsvp_members").insert(memberRows);
  if (insErr) return json({ error: insErr.message }, 500);

  return json({ rsvp_id: rsvpId });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }
  try {
    const body = await req.json();
    const action = body?.action;
    if (action === "lookup") return await lookup(body);
    if (action === "load_rsvp") return await loadRsvp(body);
    if (action === "submit_rsvp") return await submitRsvp(body);
    return json({ error: "unknown_action" }, 400);
  } catch (err) {
    return json({ error: (err as Error).message }, 500);
  }
});
import React, { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";
import { can } from "./lib/permissions";
import { geocode } from "./lib/geo";

export default function App() {
  const [session, setSession] = useState(null);
  const [meldingen, setMeldingen] = useState([]);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));

    supabase.auth.onAuthStateChange((_e, s) => {
      setSession(s);
    });
  }, []);

  useEffect(() => {
    supabase.from("meldingen").select("*").then(({ data }) => {
      setMeldingen(data || []);
    });
  }, []);

  if (!session) {
    return <div>Login required (Supabase Auth)</div>;
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>🚨 GMS Meldkamer</h1>

      {meldingen.map(m => (
        <div key={m.id}>
          {m.locatie} - {m.status}
        </div>
      ))}
    </div>
  );
}
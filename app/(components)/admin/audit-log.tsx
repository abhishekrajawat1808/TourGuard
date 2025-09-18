"use client";
import { useMemo, useState } from "react";
import { Card, Button } from "../ui";

export default function AuditLog() {
  const [rows] = useState(() => new Array(12).fill(0).map((_, i) => ({
    id: `A-${i+1}`,
    who: i % 2 ? 'admin@test.com' : 'system',
    what: i % 3 ? 'Assigned unit' : 'Resolved incident',
    when: new Date(Date.now() - i * 3600_000).toISOString(),
    where: 'Pune',
  })));

  const csv = useMemo(() => {
    const header = 'id,who,what,when,where\n';
    const body = rows.map(r => `${r.id},${r.who},${r.what},${r.when},${r.where}`).join('\n');
    return header + body;
  }, [rows]);

  function exportCsv() {
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'audit.csv'; a.click(); URL.revokeObjectURL(url);
  }

  return (
    <Card>
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium">Audit</h3>
        <Button aria-label="Export audit CSV" onClick={exportCsv}>Export CSV</Button>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-left text-muted-foreground">
            <tr><th className="py-2">ID</th><th>Who</th><th>What</th><th>When</th><th>Where</th></tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-white/10">
                <td className="py-2">{r.id}</td>
                <td>{r.who}</td>
                <td>{r.what}</td>
                <td>{r.when}</td>
                <td>{r.where}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}



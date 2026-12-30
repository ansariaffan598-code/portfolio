import { ledgerRows } from "@/data/site";

// The hero illustration: a reconciliation sheet like the one E-com Control Tower produces.
// All rows are sample data.
export default function Ledger() {
  const flagged = ledgerRows.filter((r) => r.check === "flag").length;

  return (
    <figure>
      <div className="ledger">
        <div className="ledger-title">
          <strong>Daily reconciliation</strong>
          <span>Shopify, courier and Razorpay, matched by order ID</span>
        </div>
        <div className="ledger-scroll">
          <table>
            <thead>
              <tr>
                <th scope="col">Order</th>
                <th scope="col" className="num">
                  Value
                </th>
                <th scope="col">Parcel</th>
                <th scope="col">Money in</th>
                <th scope="col">Check</th>
              </tr>
            </thead>
            <tbody>
              {ledgerRows.map((r) => (
                <tr key={r.order} className={r.check === "flag" ? "flag" : undefined}>
                  <td className="order">{r.order}</td>
                  <td className="num">{r.value}</td>
                  <td>{r.parcel}</td>
                  <td className="money">{r.money}</td>
                  <td>
                    {r.check === "ok" ? (
                      <span className="check check-ok">Matched</span>
                    ) : (
                      <span className="check check-flag">Follow up</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <td colSpan={5}>
                  {flagged} of {ledgerRows.length} orders need follow-up today
                </td>
              </tr>
            </tfoot>
          </table>
        </div>
      </div>
      <figcaption className="ledger-caption">
        Sample data. This is the kind of sheet E-com Control Tower builds every day, so stuck money
        shows up without anyone digging for it.
      </figcaption>
    </figure>
  );
}

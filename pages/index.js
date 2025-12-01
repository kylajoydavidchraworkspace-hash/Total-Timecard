import { useState } from "react";

export default function Home() {
  const [transaction, setTransaction] = useState(null);
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(false);

  async function encode(e){
    e.preventDefault();
    setLoading(true);
    const fd = new FormData();
    fd.append("transaction", transaction);
    fd.append("template", template);

    const res = await fetch("/api/encode", { method:"POST", body:fd });
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "Total_Timecard_encoded.xlsx";
    a.click();
    URL.revokeObjectURL(url);
    setLoading(false);
  }

  return (
    <div style={{padding:40}}>
      <h1>Timecard Encoder</h1>
      <form onSubmit={encode}>
        <p>Transaction File:<br/>
        <input type="file" required onChange={e=>setTransaction(e.target.files[0])}/></p>
        <p>Total Timecard Template:<br/>
        <input type="file" required onChange={e=>setTemplate(e.target.files[0])}/></p>
        <button>{loading? "Processing..." : "Encode"}</button>
      </form>
    </div>
  );
}

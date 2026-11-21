export default function Skeleton() {
  return (
    <div className="skeleton" aria-busy="true" aria-label="Loading">
      <div className="sk" style={{ height: "4rem", width: "70%", marginBottom: "1rem" }} />
      <div className="sk" style={{ height: "4rem", width: "45%" }} />
      <div className="sk" style={{ height: "6rem", width: "min(24rem,100%)", margin: "3rem 0 4rem auto" }} />
      {[0, 1, 2].map((i) => (
        <div key={i} className="sk" style={{ height: "4.5rem", marginTop: "1.2rem" }} />
      ))}
    </div>
  );
}
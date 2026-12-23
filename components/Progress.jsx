function Progress({ value }) {
  return (
    <div className="bar">
      <div className="bar-fill" style={{ width: value + "%" }}></div>
    </div>
  );
}

export default Progress;
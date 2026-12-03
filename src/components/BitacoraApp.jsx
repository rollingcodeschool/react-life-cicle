const BitacoraApp = () => {
  return (
    <section>
      <h1>Bitácora de momentos</h1>
      <textarea
        name="bio"
        id="bio"
        style={{
          borderRadius: "10px",
          padding: "5px 10px",
          width: "500px",
          minHeight: "300px",
          fontFamily: "monospace",
          fontSize: "20px",
        }}
      ></textarea>
    </section>
  );
};

export default BitacoraApp;

useEffect(() => {
  axios
    .get("http://localhost:5000/allbooks")
    .then((res) => setBooks(res.data))
    .catch((err) => console.log(err));
}, []);
return (
  <div>
    <h3>Book List</h3>
    <DisplayData Books={Books} />
  </div>
);

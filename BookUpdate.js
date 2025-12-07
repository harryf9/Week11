useEffect(() => {
  axios
    .get("http://localhost:5000/getbook/" + params.id)
    .then((res) => setState(res.data))
    .catch((err) => console.log("error has occurred", err));
}, []);
axios.post("http://localhost:5000/updatebook/" + params.id, bookdata);

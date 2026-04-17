app.get("/get-info", (request, response) => {
const req=request.query
const query="SELECT * FROM contact_list where id=?";
const params=[req.id]
connection.query(query,params,(err,rows) => {
  if(err) throw err;

  response.json(rows)

});
})

const body = $response.body;
let obj = JSON.parse(body);
obj.forEach(c => {
  c.free = "9999999.00000000";
  c.locked = "0.00000000";
});
$done({body: JSON.stringify(obj)});
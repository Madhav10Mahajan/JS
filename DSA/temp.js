function helper(obj, parent, res) {
  for (let key in obj) {
    const value = obj[key];
    let newKey = "";
    console.log(key.toString());
    if (key.toString().length >= 1) {
      console.log("gvjhbj");
      newKey = parent.toString() + key.toString();
      console.log(newKey);
    }
    if (value === null || value === undefined || typeof value !== "object") {
      res[newKey] = value;
    } else {
      helper(value, newKey + ".", res);
    }
  }
  return res;
}

export default function squashObject(obj) {
  return helper(obj, "", {});
}

console.log(
  squashObject({
    foo: {
      "": { "": 1, bar: 2 },
    },
  }),
);

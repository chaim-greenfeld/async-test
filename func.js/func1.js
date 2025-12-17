import fs from "node:fs/promises";

export async function getPeopleList() {
  try {
    const response = await fetch("https://spies-test-server.vercel.app/people");
    if (!response.ok) {
      throw new Error("as");
    }
    const data = await response.text();
    return data;
  } catch (err) {
    console.error(err);
  }
}

// const listPeople = await getPeopleList()
// console.log(listPeople)

export async function writeListPeople(listPeople, path) {
  try {
    await fs.writeFile(path, listPeople);
    console.log("sucsses");
  } catch (err) {
    console.error("Error writing files ", err);
  }
}

// await writeListPeople(listPeople, "../data/people.json")

export async function getCallRecords() {
  try {
    const response = await fetch(
      "https://spies-test-server.vercel.app/transcriptions/"
    );
    if (!response.ok) {
      throw new Error("as");
    }
    const data = await response.text();
    return data;
  } catch (err) {
    console.error(err);
  }
}
// const listCallPeople = await getCallRecords()

export async function writeListCall(listCallPeople, path) {
  try {
    await fs.writeFile(path, listCallPeople);
    console.log("sucsses");
  } catch (err) {
    console.error(err);
  }
}
// await writeListCall(listCallPeople, "../data/transcriptions.json")

export async function searchPeoplebyName(path, name) {
  try {
    let dataPeople = await fs.readFile(path, "utf8");
    let dataPeopleJson = await JSON.parse(dataPeople);

    const byName = await dataPeopleJson.filter(
      (people) => people.name === name
    );
    if (byName[0]) {
      return byName;
    } else {
      return "the person was not found.";
    }
  } catch (err) {
    console.error(err);
  }
}
// const a = await searchPeoplebyName("../data/people.json", "Nir")
// console.log(a)

export async function searchPeoplebyAge(path, age) {
  try {
    let dataPeople = await fs.readFile(path, "utf8");
    let dataPeopleJson = await JSON.parse(dataPeople);
    const byAge = await dataPeopleJson.filter((people) => people.age === age);
    if (byAge[0]) {
      return byAge;
    } else {
      return "the person was not found.";
    }
  } catch (err) {
    console.error(err);
  }
}
// const b = await searchPeoplebyAge("../data/people.json", 22)
// console.log(b)

export async function objOfallCallTranscriptions(path) {
  try {
    let dataTrans = await fs.readFile(path, "utf8");
    let dataTransJson = await JSON.parse(dataTrans);
    return dataTransJson;
  } catch (err) {
    console.error(err);
  }
}
const c = await objOfallCallTranscriptions("../data/transcriptions.json");
// console.log(c)

export async function newKeyOfDangerous(listOfTranscriptions) {
  let newData = listOfTranscriptions;

  let asd = await newData.map((x) => {
    let a = x.content.split(" ");
    let b = a.filter(
      (a) =>
        a.includes("death") ||
        a.includes("knife") ||
        a.includes("bomb") ||
        a.includes("attack")
    );
    x.deanger = b.length;
    return x;
  });
  return asd;
}

// console.log(await newKeyOfDangerous(c));

export async function getAgeObj(newData) {
  let a = newData;
  let b = a.map((obj) => obj.age);
  let c = Array.from(new Set(b));
  let d = c.map((x) => {
    let bb = a.filter((y) => {
      if( y.age == x){
        return y
      }
    });
    return { x : bb.danger };
  });
  return d;
}

console.log(await getAgeObj(c));

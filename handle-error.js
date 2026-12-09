const numbers = [10, 20, 30, 40, 50];
function getElementAtIndex(arr, index) {
  try {
    if (index < 0 || index >=arr.length) {
      throw new Error(`Invalid Index: ${index}`);
    }
    console.log(`Element ${arr[index]}`);
  }
  catch(error) {
    console.log(error.message);
  }
  finally {
    console.log("Access attempt finished");
  }
}
getElementAtIndex(numbers, 3);
getElementAtIndex(numbers, 6);

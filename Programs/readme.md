## <!-- TODO numberOccurence-->

## <!-- TODO -->

## **7. Sorting Techniques**

### **1. Bubble Sort**

Repeatedly compares adjacent elements and swaps them if they are in the wrong order. Simple but inefficient for large arrays.

```javascript
for (let i = 0; i < arr.length; i++) {
  for (let j = 0; j < arr.length - i - 1; j++) {
    if (arr[j] > arr[j + 1]) {
      const temp = arr[j];
      arr[j] = arr[j + 1];
      arr[j + 1] = temp;
    }
  }
}
```

---

### **2. Selection Sort**

Finds the smallest element in the unsorted portion of the array and swaps it with the first unsorted element.

```javascript
for (let i = 0; i < arr.length; i++) {
  let minIndex = i;
  for (let j = i + 1; j < arr.length; j++) {
    if (arr[j] < arr[minIndex]) {
      minIndex = j;
    }
  }
  if (minIndex !== i) {
    const temp = arr[i];
    arr[i] = arr[minIndex];
    arr[minIndex] = temp;
  }
}
```

---

### **3. Insertion Sort**

Builds the sorted array one element at a time by inserting each element into its correct position.

```javascript
for (let i = 1; i < arr.length; i++) {
  let key = arr[i];
  let j = i - 1;
  while (j >= 0 && arr[j] > key) {
    arr[j + 1] = arr[j];
    j--;
  }
  arr[j + 1] = key;
}
```

---

### **4. Merge Sort**

Recursively divides the array into halves, sorts each half, and merges them back together.

```javascript
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));

  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0,
    j = 0;

  while (i < left.length && j < right.length) {
    if (left[i] < right[j]) {
      result.push(left[i]);
      i++;
    } else {
      result.push(right[j]);
      j++;
    }
  }

  return result.concat(left.slice(i)).concat(right.slice(j));
}
```

---

### **5. Quick Sort**

Picks a "pivot" element, partitions the array into elements less than and greater than the pivot, and recursively sorts the partitions.

```javascript
function quickSort(arr) {
  if (arr.length <= 1) return arr;

  const pivot = arr[arr.length - 1];
  const left = [];
  const right = [];

  for (let i = 0; i < arr.length - 1; i++) {
    if (arr[i] < pivot) {
      left.push(arr[i]);
    } else {
      right.push(arr[i]);
    }
  }

  return [...quickSort(left), pivot, ...quickSort(right)];
}
```

---

### **6. Heap Sort**

Builds a max heap and repeatedly extracts the maximum element to sort the array.

```javascript
function heapSort(arr) {
  const heapify = (arr, n, i) => {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;

    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;

    if (largest !== i) {
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      heapify(arr, n, largest);
    }
  };

  for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) {
    heapify(arr, arr.length, i);
  }

  for (let i = arr.length - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }

  return arr;
}
```

---

### **7. Counting Sort**

Counts the occurrences of each element and reconstructs the sorted array. Suitable for non-negative integers with a limited range.

```javascript
function countingSort(arr) {
  const max = Math.max(...arr);
  const count = new Array(max + 1).fill(0);

  arr.forEach((num) => count[num]++);
  const sortedArr = [];

  count.forEach((freq, num) => {
    for (let i = 0; i < freq; i++) {
      sortedArr.push(num);
    }
  });

  return sortedArr;
}
```

---

### **Summary of Techniques**

| Technique          | Description                                   | Complexity (Best/Average/Worst)      |
| ------------------ | --------------------------------------------- | ------------------------------------ |
| **Bubble Sort**    | Repeatedly swaps adjacent elements.           | O(n) / O(n²) / O(n²)                 |
| **Selection Sort** | Finds the smallest element in each iteration. | O(n²) / O(n²) / O(n²)                |
| **Insertion Sort** | Builds the sorted array incrementally.        | O(n) / O(n²) / O(n²)                 |
| **Merge Sort**     | Divides and merges sorted halves.             | O(n log n) / O(n log n) / O(n log n) |
| **Quick Sort**     | Partitions around a pivot.                    | O(n log n) / O(n log n) / O(n²)      |
| **Heap Sort**      | Uses a heap data structure.                   | O(n log n) / O(n log n) / O(n log n) |
| **Counting Sort**  | Counts occurrences of elements.               | O(n + k) / O(n + k) / O(n + k)       |

#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void reverseRange(vector<int> &arr, int left, int right) {
    while (left < right) {
        int temp = arr[left];
        arr[left] = arr[right];
        arr[right] = temp;
        left++;
        right--;
    }
}

void rotateRight(vector<int> &arr, int k) {
    int n = arr.size();
    k = k % n;                          // rotating by n changes nothing
    reverseRange(arr, 0, n - 1);        // 1. reverse the whole array
    cout << "  whole reversed: ";
    printArray(arr);
    reverseRange(arr, 0, k - 1);        // 2. reverse the first k
    reverseRange(arr, k, n - 1);        // 3. reverse the rest
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5, 6, 7};
    cout << "Rotate right by 3: ";
    printArray(a);
    rotateRight(a, 3);
    cout << "Result: ";
    printArray(a);

    vector<int> b = {10, 20, 30, 40};
    cout << "Rotate right by 6: ";
    printArray(b);
    rotateRight(b, 6);                  // 6 % 4 = 2
    cout << "Result: ";
    printArray(b);
    return 0;
}

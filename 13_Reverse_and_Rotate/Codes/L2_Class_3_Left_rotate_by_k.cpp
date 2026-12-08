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

void rotateLeft(vector<int> &arr, int k) {
    int n = arr.size();
    k = k % n;
    reverseRange(arr, 0, k - 1);        // 1. reverse the first k
    reverseRange(arr, k, n - 1);        // 2. reverse the rest
    reverseRange(arr, 0, n - 1);        // 3. reverse the whole array
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5, 6, 7};
    cout << "Before:            ";
    printArray(a);
    rotateLeft(a, 2);
    cout << "Left rotate by 2:  ";
    printArray(a);

    vector<int> b = {5, 10, 15, 20, 25};
    cout << "Before:            ";
    printArray(b);
    rotateLeft(b, 7);                   // 7 % 5 = 2
    cout << "Left rotate by 7:  ";
    printArray(b);
    return 0;
}

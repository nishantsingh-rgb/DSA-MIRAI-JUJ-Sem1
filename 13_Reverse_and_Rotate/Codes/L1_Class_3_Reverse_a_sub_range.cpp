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

int main() {
    vector<int> arr = {1, 2, 3, 4, 5, 6, 7, 8};
    cout << "Original:            ";
    printArray(arr);

    reverseRange(arr, 2, 5);            // only indices 2..5 change
    cout << "Reverse index 2..5:  ";
    printArray(arr);

    reverseRange(arr, 0, 1);
    cout << "Reverse index 0..1:  ";
    printArray(arr);
    return 0;
}

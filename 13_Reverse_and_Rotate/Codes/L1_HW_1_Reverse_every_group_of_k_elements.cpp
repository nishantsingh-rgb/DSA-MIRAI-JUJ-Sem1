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

void reverseInGroups(vector<int> &arr, int k) {
    int n = arr.size();
    for (int start = 0; start < n; start += k) {
        int end = start + k - 1;
        if (end > n - 1) {
            end = n - 1;                // last group may be shorter
        }
        reverseRange(arr, start, end);
    }
}

int main() {
    vector<int> a = {1, 2, 3, 4, 5, 6, 7, 8};
    cout << "Original:    ";
    printArray(a);
    reverseInGroups(a, 3);
    cout << "Groups of 3: ";
    printArray(a);

    vector<int> b = {10, 20, 30, 40, 50, 60};
    cout << "Original:    ";
    printArray(b);
    reverseInGroups(b, 2);
    cout << "Groups of 2: ";
    printArray(b);
    return 0;
}

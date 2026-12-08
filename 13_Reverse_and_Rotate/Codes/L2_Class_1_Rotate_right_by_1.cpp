#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void rotateRightByOne(vector<int> &arr) {
    int n = arr.size();
    if (n < 2) {
        return;
    }
    int last = arr[n - 1];              // save the element that falls off
    for (int i = n - 1; i > 0; i--) {
        arr[i] = arr[i - 1];            // shift everything one step right
    }
    arr[0] = last;                      // it wraps around to the front
}

int main() {
    vector<int> arr = {1, 2, 3, 4, 5};
    cout << "Start:          ";
    printArray(arr);

    for (int step = 1; step <= 3; step++) {
        rotateRightByOne(arr);
        cout << "After rotate " << step << ": ";
        printArray(arr);
    }
    return 0;
}

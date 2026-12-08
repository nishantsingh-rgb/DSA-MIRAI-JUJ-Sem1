#include <iostream>
#include <vector>
using namespace std;

int rangeSum(const vector<int> &arr, int left, int right) {
    int sum = 0;
    for (int i = left; i <= right; i++) {   // both ends included
        sum += arr[i];
    }
    return sum;
}

int main() {
    vector<int> arr = {3, 8, 1, 6, 4, 9, 2};
    cout << "Array: ";
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;

    cout << "Sum of index 1..3 = " << rangeSum(arr, 1, 3) << endl;
    cout << "Sum of index 0..6 = " << rangeSum(arr, 0, 6) << endl;
    cout << "Sum of index 4..4 = " << rangeSum(arr, 4, 4) << endl;
    return 0;
}

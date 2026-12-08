#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void swapFirstLast(vector<int> &arr) {
    int n = arr.size();
    if (n < 2) {
        return;                         // nothing to swap
    }
    int temp = arr[0];
    arr[0] = arr[n - 1];
    arr[n - 1] = temp;
}

int main() {
    vector<int> a = {7, 2, 9, 4, 5};
    vector<int> b = {42};

    cout << "Before: ";
    printArray(a);
    swapFirstLast(a);
    cout << "After:  ";
    printArray(a);

    cout << "Before: ";
    printArray(b);
    swapFirstLast(b);
    cout << "After:  ";
    printArray(b);
    return 0;
}

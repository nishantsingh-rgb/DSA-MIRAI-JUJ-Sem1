#include <iostream>
#include <vector>
using namespace std;

void printArray(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl;
}

void moveNegativesToEnd(vector<int> &arr) {
    vector<int> temp;
    for (int x : arr) {
        if (x >= 0) {
            temp.push_back(x);          // first pass: non-negatives
        }
    }
    for (int x : arr) {
        if (x < 0) {
            temp.push_back(x);          // second pass: negatives
        }
    }
    for (int i = 0; i < (int)arr.size(); i++) {
        arr[i] = temp[i];               // copy back
    }
}

int main() {
    vector<int> a = {1, -1, 3, 2, -7, -5, 11, 6};
    cout << "Before: ";
    printArray(a);
    moveNegativesToEnd(a);
    cout << "After:  ";
    printArray(a);

    vector<int> b = {-4, -2, 8, 0, -9};
    cout << "Before: ";
    printArray(b);
    moveNegativesToEnd(b);
    cout << "After:  ";
    printArray(b);
    return 0;
}

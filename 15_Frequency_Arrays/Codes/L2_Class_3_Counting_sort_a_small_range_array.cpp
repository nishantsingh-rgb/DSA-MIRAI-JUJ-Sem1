#include <iostream>
#include <vector>
using namespace std;

void countingSort(vector<int> &arr) {
    int count[10] = {0};                // values are 0..9
    for (int x : arr) {
        count[x]++;
    }
    int pos = 0;
    for (int v = 0; v < 10; v++) {
        for (int k = 0; k < count[v]; k++) {
            arr[pos] = v;               // write v, count[v] times
            pos++;
        }
    }
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {4, 1, 3, 4, 0, 9, 1, 4};
    vector<int> b = {2, 0, 2, 1, 1, 0};

    cout << "Before: ";
    printVector(a);
    countingSort(a);
    cout << "After:  ";
    printVector(a);

    cout << "Before: ";
    printVector(b);
    countingSort(b);
    cout << "After:  ";
    printVector(b);
    return 0;
}

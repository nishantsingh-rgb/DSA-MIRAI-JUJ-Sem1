#include <iostream>
#include <vector>
using namespace std;

void printSubsets(const vector<int> &arr) {
    int n = arr.size();
    int total = 1 << n;                         // 2^n subsets
    for (int mask = 0; mask < total; mask++) {
        cout << "mask " << mask << ": { ";
        for (int i = 0; i < n; i++) {
            if (mask & (1 << i)) {              // bit i on -> take arr[i]
                cout << arr[i] << " ";
            }
        }
        cout << "}" << endl;
    }
}

int main() {
    vector<int> arr = {1, 2, 3};
    cout << "Subsets of {1, 2, 3}:" << endl;
    printSubsets(arr);

    vector<int> two = {5, 9};
    cout << "Subsets of {5, 9}:" << endl;
    printSubsets(two);
    return 0;
}

#include <iostream>
#include <vector>
using namespace std;

void printFrequencies(const vector<int> &arr) {
    int count[10] = {0};                // values are 0..9
    for (int x : arr) {
        count[x]++;                     // the value itself is the index
    }
    for (int v = 0; v < 10; v++) {
        if (count[v] > 0) {
            cout << "  " << v << " -> " << count[v] << endl;
        }
    }
}

int main() {
    vector<int> a = {3, 1, 3, 7, 1, 3, 9};
    vector<int> b = {5, 5, 5, 5};

    cout << "Array a:" << endl;
    printFrequencies(a);
    cout << "Array b:" << endl;
    printFrequencies(b);
    return 0;
}

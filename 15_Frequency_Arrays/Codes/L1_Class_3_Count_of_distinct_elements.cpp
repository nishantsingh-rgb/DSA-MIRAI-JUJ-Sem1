#include <iostream>
#include <vector>
using namespace std;

int countDistinct(const vector<int> &arr) {
    int count[101] = {0};               // values are 0..100
    for (int x : arr) {
        count[x]++;
    }
    int distinct = 0;
    for (int v = 0; v <= 100; v++) {
        if (count[v] > 0) {             // seen at least once
            distinct++;
        }
    }
    return distinct;
}

int main() {
    vector<int> a = {5, 3, 5, 8, 3, 5, 1};
    vector<int> b = {7, 7, 7, 7};
    vector<int> c = {0, 1, 2, 3, 4};

    cout << "Distinct in a: " << countDistinct(a) << endl;
    cout << "Distinct in b: " << countDistinct(b) << endl;
    cout << "Distinct in c: " << countDistinct(c) << endl;
    return 0;
}

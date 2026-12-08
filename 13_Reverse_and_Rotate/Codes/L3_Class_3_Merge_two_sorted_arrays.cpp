#include <iostream>
#include <vector>
using namespace std;

vector<int> mergeSorted(const vector<int> &a, const vector<int> &b) {
    vector<int> result;
    int i = 0, j = 0;
    while (i < (int)a.size() && j < (int)b.size()) {
        if (a[i] <= b[j]) {
            result.push_back(a[i]);     // take the smaller front
            i++;
        } else {
            result.push_back(b[j]);
            j++;
        }
    }
    while (i < (int)a.size()) {         // copy leftovers of a
        result.push_back(a[i]);
        i++;
    }
    while (j < (int)b.size()) {         // copy leftovers of b
        result.push_back(b[j]);
        j++;
    }
    return result;
}

void test(const vector<int> &a, const vector<int> &b) {
    vector<int> merged = mergeSorted(a, b);
    cout << "Merged: ";
    for (int x : merged) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    test({1, 4, 7, 10}, {2, 3, 8});
    test({5, 6}, {1, 2, 3, 9});
    test({}, {4, 5});
    return 0;
}

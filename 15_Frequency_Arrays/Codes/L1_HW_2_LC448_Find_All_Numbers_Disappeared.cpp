#include <iostream>
#include <vector>
using namespace std;

vector<int> findDisappeared(const vector<int> &nums) {
    int n = nums.size();
    vector<int> count(n + 1, 0);        // values are 1..n
    for (int x : nums) {
        count[x]++;
    }
    vector<int> missing;
    for (int v = 1; v <= n; v++) {
        if (count[v] == 0) {            // never seen
            missing.push_back(v);
        }
    }
    return missing;
}

void printVector(const vector<int> &v) {
    cout << "[";
    for (int i = 0; i < (int)v.size(); i++) {
        if (i > 0) {
            cout << ", ";
        }
        cout << v[i];
    }
    cout << "]" << endl;
}

int main() {
    vector<int> a = {4, 3, 2, 7, 8, 2, 3, 1};
    vector<int> b = {1, 1};
    vector<int> c = {1, 2, 3};

    cout << "Missing in a: ";
    printVector(findDisappeared(a));
    cout << "Missing in b: ";
    printVector(findDisappeared(b));
    cout << "Missing in c: ";
    printVector(findDisappeared(c));
    return 0;
}

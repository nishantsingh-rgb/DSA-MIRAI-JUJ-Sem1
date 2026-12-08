#include <iostream>
#include <vector>
using namespace std;

vector<int> buildPrefix(const vector<int> &arr) {
    int n = arr.size();
    vector<int> prefix(n);
    prefix[0] = arr[0];
    for (int i = 1; i < n; i++) {
        prefix[i] = prefix[i - 1] + arr[i];     // running total so far
    }
    return prefix;
}

void show(const vector<int> &arr) {
    vector<int> prefix = buildPrefix(arr);
    cout << "arr:    ";
    for (int x : arr) {
        cout << x << " ";
    }
    cout << endl << "prefix: ";
    for (int x : prefix) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    show({2, 4, 1, 5, 3});
    show({-3, 7, 0, -2});
    return 0;
}

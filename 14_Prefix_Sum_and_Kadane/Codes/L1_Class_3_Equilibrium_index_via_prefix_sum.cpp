#include <iostream>
#include <vector>
using namespace std;

// Index i where (sum of elements left of i) == (sum of elements right of i).
int equilibriumIndex(const vector<int> &arr) {
    int total = 0;
    for (int x : arr) {
        total += x;
    }
    int leftSum = 0;
    for (int i = 0; i < (int)arr.size(); i++) {
        int rightSum = total - leftSum - arr[i];    // everything after i
        if (leftSum == rightSum) {
            return i;
        }
        leftSum += arr[i];
    }
    return -1;
}

void test(const vector<int> &arr) {
    for (int x : arr) {
        cout << x << " ";
    }
    cout << "-> equilibrium index = " << equilibriumIndex(arr) << endl;
}

int main() {
    test({-7, 1, 5, 2, -4, 3, 0});
    test({1, 7, 3, 6, 5, 6});
    test({1, 2, 3});
    return 0;
}

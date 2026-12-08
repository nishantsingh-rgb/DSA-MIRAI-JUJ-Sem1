#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// Counts unique value pairs (a, b) with b - a == k, for k > 0.
int countPairsWithDiff(vector<int> arr, int k) {
    sort(arr.begin(), arr.end());
    int n = arr.size();
    int i = 0, j = 1, count = 0;
    while (j < n) {
        if (i == j) {
            j++;                                // pointers must stay apart
            continue;
        }
        int diff = arr[j] - arr[i];
        if (diff == k) {
            cout << "  (" << arr[i] << ", " << arr[j] << ")" << endl;
            count++;
            int value = arr[i];
            while (i < n && arr[i] == value) {
                i++;                            // skip copies of this value
            }
        } else if (diff < k) {
            j++;                                // need a bigger difference
        } else {
            i++;                                // need a smaller difference
        }
    }
    return count;
}

int main() {
    vector<int> a = {1, 5, 3, 4, 2};
    vector<int> b = {3, 1, 4, 1, 5};
    vector<int> c = {8, 12, 16, 4, 0, 20};

    cout << "a, k = 2:" << endl;
    int total = countPairsWithDiff(a, 2);
    cout << "  total = " << total << endl;

    cout << "b, k = 2:" << endl;
    total = countPairsWithDiff(b, 2);
    cout << "  total = " << total << endl;

    cout << "c, k = 4:" << endl;
    total = countPairsWithDiff(c, 4);
    cout << "  total = " << total << endl;
    return 0;
}

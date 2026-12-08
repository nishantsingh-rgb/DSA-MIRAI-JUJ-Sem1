#include <iostream>
#include <vector>
using namespace std;

int maxWindowSum(const vector<int> &arr, int k) {
    int windowSum = 0;
    for (int i = 0; i < k; i++) {
        windowSum += arr[i];                // sum of the first window
    }
    int best = windowSum;
    cout << "  window [0.." << k - 1 << "] sum = " << windowSum << endl;
    for (int i = k; i < (int)arr.size(); i++) {
        windowSum += arr[i] - arr[i - k];   // add new element, drop the old one
        cout << "  window [" << i - k + 1 << ".." << i << "] sum = " << windowSum << endl;
        if (windowSum > best) {
            best = windowSum;
        }
    }
    return best;
}

int main() {
    vector<int> arr = {100, 200, 300, 400};
    cout << "arr = {100, 200, 300, 400}, k = 2" << endl;
    int best = maxWindowSum(arr, 2);
    cout << "Maximum sum = " << best << endl;

    vector<int> arr2 = {1, 4, 2, 10, 23, 3, 1, 0, 20};
    cout << "arr = {1, 4, 2, 10, 23, 3, 1, 0, 20}, k = 4" << endl;
    best = maxWindowSum(arr2, 4);
    cout << "Maximum sum = " << best << endl;
    return 0;
}

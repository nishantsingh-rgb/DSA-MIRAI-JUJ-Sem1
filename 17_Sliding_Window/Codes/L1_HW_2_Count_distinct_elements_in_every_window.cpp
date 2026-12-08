#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

vector<int> countDistinct(const vector<int> &arr, int k) {
    unordered_map<int, int> freq;           // value -> count inside window
    vector<int> result;
    for (int i = 0; i < (int)arr.size(); i++) {
        freq[arr[i]]++;                     // add the new element
        if (i >= k) {
            int old = arr[i - k];           // element leaving the window
            freq[old]--;
            if (freq[old] == 0) {
                freq.erase(old);            // gone completely: not distinct anymore
            }
        }
        if (i >= k - 1) {
            result.push_back(freq.size());
        }
    }
    return result;
}

void printVector(const vector<int> &v) {
    for (int i = 0; i < (int)v.size(); i++) {
        cout << v[i] << " ";
    }
    cout << endl;
}

int main() {
    vector<int> arr = {1, 2, 1, 3, 4, 2, 3};
    cout << "arr = {1, 2, 1, 3, 4, 2, 3}, k = 4" << endl;
    cout << "Distinct counts: ";
    printVector(countDistinct(arr, 4));

    vector<int> arr2 = {4, 1, 1};
    cout << "arr = {4, 1, 1}, k = 2" << endl;
    cout << "Distinct counts: ";
    printVector(countDistinct(arr2, 2));
    return 0;
}

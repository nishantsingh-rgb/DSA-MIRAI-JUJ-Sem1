#include <iostream>
#include <vector>
using namespace std;

vector<int> firstNegatives(const vector<int> &arr, int k) {
    vector<int> result;
    vector<int> negIdx;                     // indexes of negatives, in order
    int front = 0;                          // first still-useful entry in negIdx
    for (int i = 0; i < (int)arr.size(); i++) {
        if (arr[i] < 0) {
            negIdx.push_back(i);
        }
        if (i >= k - 1) {                   // a full window ends at i
            while (front < (int)negIdx.size() && negIdx[front] < i - k + 1) {
                front++;                    // this negative left the window
            }
            if (front < (int)negIdx.size()) {
                result.push_back(arr[negIdx[front]]);
            } else {
                result.push_back(0);        // no negative in this window
            }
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
    vector<int> arr = {-8, 2, 3, -6, 10};
    cout << "arr = {-8, 2, 3, -6, 10}, k = 2" << endl;
    cout << "First negatives: ";
    printVector(firstNegatives(arr, 2));

    vector<int> arr2 = {12, -1, -7, 8, -15, 30, 16, 28};
    cout << "arr = {12, -1, -7, 8, -15, 30, 16, 28}, k = 3" << endl;
    cout << "First negatives: ";
    printVector(firstNegatives(arr2, 3));
    return 0;
}

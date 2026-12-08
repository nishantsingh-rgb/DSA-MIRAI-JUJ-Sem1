#include <iostream>
#include <vector>
using namespace std;

void printAllSubarrays(const vector<int> &arr) {
    int n = arr.size();
    int count = 0;
    for (int start = 0; start < n; start++) {           // pick where it begins
        for (int end = start; end < n; end++) {         // pick where it ends
            cout << "  [";
            for (int k = start; k <= end; k++) {        // print arr[start..end]
                cout << arr[k];
                if (k < end) {
                    cout << ", ";
                }
            }
            cout << "]" << endl;
            count++;
        }
    }
    cout << "Total subarrays = " << count << " (n*(n+1)/2 = " << n * (n + 1) / 2 << ")" << endl;
}

int main() {
    vector<int> arr = {1, 2, 3, 4};
    cout << "Subarrays of {1, 2, 3, 4}:" << endl;
    printAllSubarrays(arr);

    vector<int> small = {7, 9};
    cout << "Subarrays of {7, 9}:" << endl;
    printAllSubarrays(small);
    return 0;
}

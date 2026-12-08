#include <iostream>
#include <vector>
using namespace std;

// Puts every value < pivot before every value >= pivot.
// Returns how many values are smaller than the pivot.
int partitionAround(vector<int> &arr, int pivot) {
    int slow = 0;                               // end of the "small" zone
    for (int fast = 0; fast < (int)arr.size(); fast++) {
        if (arr[fast] < pivot) {
            int temp = arr[slow];
            arr[slow] = arr[fast];
            arr[fast] = temp;
            slow++;                             // small zone grows by one
        }
    }
    return slow;
}

void printVector(const vector<int> &v) {
    for (int x : v) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    vector<int> a = {7, 2, 9, 4, 1, 8, 3};
    vector<int> b = {5, 5, 1, 6, 2};

    int k = partitionAround(a, 5);
    cout << "pivot 5: ";
    printVector(a);
    cout << "  first " << k << " values are < 5" << endl;

    k = partitionAround(b, 5);
    cout << "pivot 5: ";
    printVector(b);
    cout << "  first " << k << " values are < 5" << endl;
    return 0;
}

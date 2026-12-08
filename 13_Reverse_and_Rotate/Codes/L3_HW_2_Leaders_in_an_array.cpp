#include <iostream>
#include <vector>
using namespace std;

// A leader is bigger than every element to its right.
vector<int> findLeaders(const vector<int> &arr) {
    vector<int> leaders;
    int n = arr.size();
    int maxRight = arr[n - 1];
    leaders.push_back(maxRight);        // last element is always a leader
    for (int i = n - 2; i >= 0; i--) {
        if (arr[i] > maxRight) {
            maxRight = arr[i];
            leaders.push_back(arr[i]);
        }
    }
    // collected right-to-left, so reverse to get original order
    int left = 0, right = leaders.size() - 1;
    while (left < right) {
        int temp = leaders[left];
        leaders[left] = leaders[right];
        leaders[right] = temp;
        left++;
        right--;
    }
    return leaders;
}

void test(const vector<int> &arr) {
    vector<int> leaders = findLeaders(arr);
    cout << "Leaders: ";
    for (int x : leaders) {
        cout << x << " ";
    }
    cout << endl;
}

int main() {
    test({16, 17, 4, 3, 5, 2});
    test({1, 2, 3, 4});
    test({9, 7, 5, 3});
    return 0;
}

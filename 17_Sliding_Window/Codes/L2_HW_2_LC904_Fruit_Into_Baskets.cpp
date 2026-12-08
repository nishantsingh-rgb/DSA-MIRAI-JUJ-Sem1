#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;

int totalFruit(const vector<int> &fruits) {
    unordered_map<int, int> basket;         // fruit type -> count in window
    int left = 0, best = 0;
    for (int right = 0; right < (int)fruits.size(); right++) {
        basket[fruits[right]]++;            // pick this tree
        while (basket.size() > 2) {         // 3 types: drop trees from the left
            basket[fruits[left]]--;
            if (basket[fruits[left]] == 0) {
                basket.erase(fruits[left]);
            }
            left++;
        }
        int len = right - left + 1;
        if (len > best) {
            best = len;
        }
    }
    return best;
}

int main() {
    vector<int> f1 = {1, 2, 1};
    cout << "fruits = {1, 2, 1} -> " << totalFruit(f1) << endl;

    vector<int> f2 = {0, 1, 2, 2};
    cout << "fruits = {0, 1, 2, 2} -> " << totalFruit(f2) << endl;

    vector<int> f3 = {1, 2, 3, 2, 2};
    cout << "fruits = {1, 2, 3, 2, 2} -> " << totalFruit(f3) << endl;

    vector<int> f4 = {3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4};
    cout << "fruits = {3, 3, 3, 1, 2, 1, 1, 2, 3, 3, 4} -> " << totalFruit(f4) << endl;
    return 0;
}

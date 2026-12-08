#include <iostream>
#include <vector>
using namespace std;

int maxProfit(const vector<int> &prices) {
    int minPrice = prices[0];
    int best = 0;                       // not trading is allowed, so 0 at least
    for (int i = 1; i < (int)prices.size(); i++) {
        int profit = prices[i] - minPrice;      // sell today, bought at the lowest so far
        if (profit > best) {
            best = profit;
        }
        if (prices[i] < minPrice) {
            minPrice = prices[i];
        }
    }
    return best;
}

int main() {
    vector<int> a = {7, 1, 5, 3, 6, 4};
    vector<int> b = {7, 6, 4, 3, 1};
    vector<int> c = {2, 4, 1, 7};

    cout << "{7, 1, 5, 3, 6, 4} -> profit = " << maxProfit(a) << endl;
    cout << "{7, 6, 4, 3, 1}    -> profit = " << maxProfit(b) << endl;
    cout << "{2, 4, 1, 7}       -> profit = " << maxProfit(c) << endl;
    return 0;
}

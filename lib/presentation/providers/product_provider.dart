import 'package:flutter/foundation.dart';

import '../../datasource/product_api_service.dart';
import '../../datamodel/product.dart';

enum SortBy { none, priceAsc, priceDesc }

class ProductProvider extends ChangeNotifier {
  final ProductApiService _apiService;

  ProductProvider({ProductApiService? apiService})
      : _apiService = apiService ?? ProductApiService();

  List<Product> _products = [];
  bool _isLoading = false;
  String? _error;

  String _searchQuery = '';
  String _selectedCategory = 'All';
  SortBy _sortBy = SortBy.none;

  List<Product> get products => _products;
  bool get isLoading => _isLoading;
  String? get error => _error;

  String get searchQuery => _searchQuery;
  String get selectedCategory => _selectedCategory;
  SortBy get sortBy => _sortBy;

  List<String> get categories {
    final set = <String>{};
    for (final p in _products) {
      if (p.category.isNotEmpty) set.add(p.category);
    }
    final list = ['All', ...set.toList()..sort()];
    return list;
  }

  Future<void> fetchProducts() async {
    if (_isLoading) return;
    _isLoading = true;
    _error = null;
    notifyListeners();
    try {
      _products = await _apiService.fetchProducts();
    } catch (e) {
      _error = e.toString();
    } finally {
      _isLoading = false;
      notifyListeners();
    }
  }

  void setSearchQuery(String value) {
    if (value == _searchQuery) return;
    _searchQuery = value;
    notifyListeners();
  }

  void setSelectedCategory(String value) {
    if (value == _selectedCategory) return;
    _selectedCategory = value;
    notifyListeners();
  }

  void setSortBy(SortBy value) {
    if (value == _sortBy) return;
    _sortBy = value;
    notifyListeners();
  }

  List<Product> get filteredProducts {
    Iterable<Product> list = _products;

    final q = _searchQuery.trim().toLowerCase();
    if (q.isNotEmpty) {
      list = list.where((p) => p.title.toLowerCase().contains(q));
    }

    if (_selectedCategory != 'All') {
      list = list.where((p) => p.category == _selectedCategory);
    }

    final productsList = list.toList();

    switch (_sortBy) {
      case SortBy.priceAsc:
        productsList.sort((a, b) => a.price.compareTo(b.price));
        break;
      case SortBy.priceDesc:
        productsList.sort((a, b) => b.price.compareTo(a.price));
        break;
      case SortBy.none:
        break;
    }

    return productsList;
  }
}

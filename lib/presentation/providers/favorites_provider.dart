import 'package:flutter/foundation.dart';
import 'package:shared_preferences/shared_preferences.dart';

class FavoritesProvider extends ChangeNotifier {
  static const String _prefsKey = 'favorite_ids';

  final Set<int> _favoriteIds = <int>{};
  bool _initialized = false;

  FavoritesProvider() {
    _loadFavorites();
  }

  bool get isInitialized => _initialized;

  Set<int> get favoriteIds => Set.unmodifiable(_favoriteIds);

  bool isFavorite(int productId) => _favoriteIds.contains(productId);

  Future<void> toggleFavorite(int productId) async {
    if (_favoriteIds.contains(productId)) {
      _favoriteIds.remove(productId);
    } else {
      _favoriteIds.add(productId);
    }
    notifyListeners();
    await _saveFavorites();
  }

  Future<void> _loadFavorites() async {
    try {
      final prefs = await SharedPreferences.getInstance();
      final list = prefs.getStringList(_prefsKey) ?? <String>[];
      _favoriteIds
        ..clear()
        ..addAll(list.map(int.parse));
    } catch (_) {
      // ignore parse errors
    } finally {
      _initialized = true;
      notifyListeners();
    }
  }

  Future<void> _saveFavorites() async {
    final prefs = await SharedPreferences.getInstance();
    await prefs.setStringList(
      _prefsKey,
      _favoriteIds.map((e) => e.toString()).toList(),
    );
  }
}

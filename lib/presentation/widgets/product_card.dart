import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../../datamodel/product.dart';
import '../providers/favorites_provider.dart';
import '../screens/details_screen.dart';

class ProductCard extends StatelessWidget {
  final Product product;

  const ProductCard({super.key, required this.product});

  @override
  Widget build(BuildContext context) {
    return InkWell(
      onTap: () {
        Navigator.of(context).push(
          MaterialPageRoute(
            builder: (_) => DetailsScreen(product: product),
          ),
        );
      },
      child: Card(
        clipBehavior: Clip.antiAlias,
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.stretch,
          children: [
            Expanded(
              child: Image.network(
                product.image,
                fit: BoxFit.contain,
                errorBuilder: (_, __, ___) => const Center(child: Icon(Icons.image_not_supported)),
              ),
            ),
            Padding(
              padding: const EdgeInsets.all(8),
              child: Text(
                product.title,
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
                style: const TextStyle(fontWeight: FontWeight.w600),
              ),
            ),
            Padding(
              padding: const EdgeInsets.symmetric(horizontal: 8),
              child: Text('\$${product.price.toStringAsFixed(2)}'),
            ),
            const SizedBox(height: 4),
            _FavoriteRow(productId: product.id),
          ],
        ),
      ),
    );
  }
}

class _FavoriteRow extends StatelessWidget {
  final int productId;

  const _FavoriteRow({required this.productId});

  @override
  Widget build(BuildContext context) {
    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 4),
      child: Row(
        mainAxisAlignment: MainAxisAlignment.end,
        children: [
          Selector<FavoritesProvider, bool>(
            selector: (_, fav) => fav.isFavorite(productId),
            builder: (_, isFav, __) => IconButton(
              icon: Icon(isFav ? Icons.favorite : Icons.favorite_border, color: Colors.red),
              onPressed: () => context.read<FavoritesProvider>().toggleFavorite(productId),
              tooltip: isFav ? 'Remove from favorites' : 'Add to favorites',
            ),
          ),
        ],
      ),
    );
  }
}

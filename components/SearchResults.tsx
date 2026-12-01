import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/Text';

import { ListRow } from '@/components/ListRow';
import { ProductThumb } from '@/components/ProductThumb';
import { space, type } from '@/constants/tokens';
import { makeStyles } from '@/hooks/useTheme';
import { exploreCopy } from '@/data/exploreCopy';
import { searchArticles, searchIngredients, searchProducts } from '@/lib/explore';

type SearchResultsProps = {
  query: string;
  // Text color for pages with their own paper color (Explore)
  ink?: string;
  onOpen?: () => void;
};

// Products, ingredients and articles that match a search. Shared by Explore and the Search page
export function SearchResults({ query, ink, onOpen }: SearchResultsProps) {
  const styles = useStyles();
  const router = useRouter();
  const found = searchProducts(query);
  const ingredients = searchIngredients(query).slice(0, 6);
  const articles = searchArticles(query);
  const total = found.length + ingredients.length + articles.length;
  const tone = ink ? { color: ink } : null;
  const go = (href: Parameters<typeof router.push>[0]) => {
    onOpen?.();
    router.push(href);
  };

  if (total === 0) {
    return <Text style={[styles.body, tone]}>{exploreCopy.noResults}</Text>;
  }
  return (
    <View style={styles.section}>
      <Text style={[styles.meta, tone]} accessibilityLiveRegion="polite">
        {exploreCopy.searchResults(total, query.trim())}
      </Text>
      {found.length ? <Text style={[styles.sectionTitle, tone]}>{exploreCopy.productsHeading}</Text> : null}
      {found.map((product) => (
        <ListRow
          key={product.id}
          label={product.name}
          detail={`${product.brand} · ${product.type}`}
          leading={<ProductThumb product={product} />}
          onPress={() => go(`/explore/product/${product.id}`)}
        />
      ))}
      {ingredients.length ? <Text style={[styles.sectionTitle, tone]}>{exploreCopy.ingredientsHeading}</Text> : null}
      {ingredients.map((name) => (
        <ListRow key={name} label={name} onPress={() => go({ pathname: '/explore/ingredient/[name]', params: { name } })} />
      ))}
      {articles.length ? <Text style={[styles.sectionTitle, tone]}>{exploreCopy.articlesHeading}</Text> : null}
      {articles.map((article) => (
        <ListRow key={article.id} label={article.title} onPress={() => go(`/explore/article/${article.id}`)} />
      ))}
    </View>
  );
}

const useStyles = makeStyles((c) => StyleSheet.create({
  section: {
    gap: space[12],
  },
  sectionTitle: {
    ...type.title,
    color: c.ink,
  },
  meta: {
    ...type.caption,
    color: c.inkMuted,
  },
  body: {
    ...type.body,
    color: c.ink,
  },
}));

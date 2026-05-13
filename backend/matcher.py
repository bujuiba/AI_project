from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

from models import Item


def chinese_tokenizer(text):
    return list(text.replace(" ", ""))


def find_matches(target_item: Item, candidate_items: list[Item], top_n: int = 5) -> list[dict]:
    if not candidate_items:
        return []

    target_text = f"{target_item.title} {target_item.description} {target_item.location}"
    candidate_texts = [
        f"{item.title} {item.description} {item.location}" for item in candidate_items
    ]

    vectorizer = TfidfVectorizer(tokenizer=chinese_tokenizer, token_pattern=None)
    all_texts = [target_text] + candidate_texts
    tfidf_matrix = vectorizer.fit_transform(all_texts)

    similarities = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:]).flatten()

    top_indices = similarities.argsort()[-top_n:][::-1]

    matches = []
    for i in top_indices:
        if similarities[i] > 0:
            matches.append(
                {
                    "id": candidate_items[i].id,
                    "type": candidate_items[i].type,
                    "title": candidate_items[i].title,
                    "location": candidate_items[i].location,
                    "date": candidate_items[i].date,
                    "similarity": round(float(similarities[i]), 4),
                }
            )

    return matches

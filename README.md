# Portfolio — Muyama Monica

**Data Scientist · Software Engineer · ML Systems Builder**

A professional portfolio website built with [Quarto](https://quarto.org), showcasing projects in machine learning, backend engineering, and data infrastructure.

🌐 **Live site:** [monicamuyama.github.io](https://monicamuyama.github.io)

---

## Projects

| Project | Domain | Stack | Highlight |
|---------|--------|-------|-----------|
| [Loan Default Prediction](projects/loan-default.qmd) | FinTech / Credit Risk | Python, XGBoost, SHAP | 89% accuracy, 0.91 AUC-ROC |
| [Sortify](projects/sortify.qmd) | Urban Tech / Sustainability | PyTorch, FastAPI, IoT | 94% CV accuracy, real-time routing |
| [RAG System — Old Mutual](projects/rag-system.qmd) | Enterprise AI | LangChain, FAISS, FastAPI | 30× faster query resolution |
| [Data Pipeline — ACE/IDI](projects/data-pipeline.qmd) | Health Research / ETL | Python, Pandas, PostgreSQL | 70% time saved, zero manual errors |

---

## Tech Stack

- **Site generator:** [Quarto](https://quarto.org)
- **Theme:** Darkly + custom SCSS
- **Hosting:** GitHub Pages (`/docs` output)
- **Languages:** Python, SQL, JavaScript
- **ML:** PyTorch, scikit-learn, XGBoost, LangChain
- **Backend:** FastAPI, PostgreSQL, Docker
- **Frontend:** Next.js, React

---

## Local Development

### Prerequisites

- [Quarto CLI](https://quarto.org/docs/get-started/) installed
- Python 3.10+ (for code execution in notebooks)

### Setup

```bash
git clone https://github.com/monicamuyama/portfolio.git
cd portfolio

# Preview the site locally (hot reload)
quarto preview

# Build for production
quarto render
```

The output goes to `/docs` — configured for GitHub Pages.

---

## Deployment (GitHub Pages)

1. Push to `main`
2. GitHub Actions runs `quarto render`
3. Output in `/docs` is served at `monicamuyama.github.io`

Or manually:
```bash
quarto render
git add docs/
git commit -m "Build portfolio"
git push
```

---

## Structure

```
portfolio/
├── _quarto.yml          # Site config, navbar, theme
├── index.qmd            # Homepage
├── projects.qmd         # Projects listing
├── blog.qmd             # Blog listing
├── contact.qmd          # Contact page
├── projects/
│   ├── loan-default.qmd
│   ├── sortify.qmd
│   ├── rag-system.qmd
│   └── data-pipeline.qmd
├── blog/
│   ├── rag-from-scratch.qmd
│   ├── xgboost-vs-dl.qmd
│   └── sortify-ml.qmd
└── assets/
    └── css/
        ├── custom.scss   # SCSS theme overrides
        └── style.css     # Custom component styles
```

---

## Customisation Checklist

Before going live, update these:

- [ ] `_quarto.yml` — your name, GitHub URL, LinkedIn URL, site-url
- [ ] `index.qmd` — name, bio, email, stats, and featured work
- [ ] All project case studies — real metrics, real GitHub links
- [ ] `assets/cv-yourname.pdf` — your actual CV

---

## Contact

**Muyama Monica** · Kampala, Uganda  
✉ [you@email.com](mailto:muyamamonica@gmail.com)  
🔗 [LinkedIn](https://www.linkedin.com/in/monica-muyama-83333a219/) · [GitHub](https://github.com/monicamuyama)

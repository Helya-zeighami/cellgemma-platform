# First CellGemma Cloud Prediction

CellGemma is not downloaded to the Mac during this stage. Google Colab provides
a temporary cloud computer, so the model download and prediction run there.

## Goal

Run the official **Panobinostat** example. In simple terms, we ask the model:

> If this drug is applied to a laboratory cell at a specific concentration,
> which gene switches may become more or less active?

This is a research prediction. It is not medical advice or a treatment
recommendation.

## Steps

1. Open the project at `http://localhost:5173`.
2. Select **Run the first prediction in Google Colab**.
3. Sign in to Google if Colab requests it.
4. In Colab, open **Runtime → Change runtime type**.
5. Select **GPU** as the hardware accelerator and save.
6. Run the notebook cells in order, starting from the top.
7. The first run may take several minutes because the model is downloaded into
   the temporary Colab environment.

## Understanding the first output

The initial output contains gene names:

- `+` means the model predicts increased gene activity.
- `-` means the model predicts decreased gene activity.
- Genes appearing earlier in the list received a higher rank from the model.

You do not need to know the gene names or their biological roles yet. At this
stage, we only verify that the official process runs from beginning to end and
produces a result.

## Record these details

- Drug: `Panobinostat`
- Concentration: `0.5 uM`
- Decoder: `tahoe`
- Model execution time
- Raw gene output
- Any error displayed by Colab

CellGemma is not a conversational model. Do not prompt it like ChatGPT. Its
input must use the exact structure provided by the official notebook.

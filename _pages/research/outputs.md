---
title: Outputs
permalink: /research/outputs/
description: Publications, data releases, archives and code
---

{%- comment -%}
  The lists below come from _bibliography/outputs.bib.
  To add an item: on its Zenodo page, choose Export → BibTeX, and paste the
  result into outputs.bib. Add  keywords = {deliverable}, {publication},
  {talk} or {earlier}  to choose the heading it appears under.
{%- endcomment %}

## Data releases and archives

Zenodo archives (with DOIs) of the edition, the transcriptions, this website and the code.

{% bibliography --file outputs --query @*[keywords~=deliverable] --group_by none %}

## Publications

{% bibliography --file outputs --query @*[keywords~=publication] --group_by none %}

## Talks and presentations

{% bibliography --file outputs --query @*[keywords~=talk] --group_by none %}

## Code repositories

| Repository | Contents |
|---|---|
| [ankleb/VERGAP](https://github.com/ankleb/VERGAP) | Edition and manuscript transcriptions (TEI) |
| [ankleb/VERGAP-project](https://github.com/ankleb/VERGAP-project) | This website |

TODO: add the Gaṇapāṭha Concordance repositories once they are public.

## Earlier publications related to the project

{% bibliography --file outputs --query @*[keywords~=earlier] --group_by none %}

---
title: Research bibliography
permalink: /research/bibliography/
description: The evolving research bibliography of the project, arranged by topic
last_updated: 2026-12-22
---

{%- comment -%}
  Every entry in _bibliography/references.bib appears here once you give it
  ONE of these keywords:
    keywords = {prakasavarsa}   Prakāśavarṣa
    keywords = {gpv}            The Gaṇapāṭhavivṛti
    keywords = {ganapatha}      The Gaṇapāṭha
    keywords = {didactics}      Didactics of technical knowledge in Sanskrit
    keywords = {tools}          Tools and methods
  To add a section: copy one block below and choose a new keyword.
{%- endcomment %}

TODO: A short introduction to the bibliography.

## Prakāśavarṣa {#prakasavarsa}

{% bibliography --query @*[keywords~=prakasavarsa] --group_by none --sort_by author,year --order ascending,ascending %}

## The <i>Gaṇapāṭhavivṛti</i> {#gpv}

{% bibliography --query @*[keywords~=gpv] --group_by none --sort_by author,year --order ascending,ascending %}

## The Gaṇapāṭha {#ganapatha}

{% bibliography --query @*[keywords~=ganapatha] --group_by none --sort_by author,year --order ascending,ascending %}

## Didactics of technical knowledge in Sanskrit {#didactics}

{% bibliography --query @*[keywords~=didactics] --group_by none --sort_by author,year --order ascending,ascending %}

## Tools and methods {#tools}

{% bibliography --query @*[keywords~=tools] --group_by none --sort_by author,year --order ascending,ascending %}

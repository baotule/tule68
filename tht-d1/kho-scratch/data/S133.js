makeLesson("S133", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Đảo",
        0
      ],
      [
        "set",
        "Đầu",
        0
      ],
      [
        "set",
        "Đuôi",
        0
      ],
      [
        "set",
        "Lần",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "say",
        "Sách đang mở"
      ]
    ],
    [
      0,
      [
        "receive",
        "Lùi"
      ],
      [
        "set",
        "Chỗ",
        4
      ],
      [
        "tempo",
        108
      ],
      [
        "repeat",
        [
          "var",
          "Lần"
        ],
        [
          [
            "set",
            "Nốt",
            [
              "item",
              [
                "var",
                "Chỗ"
              ],
              "Dãy"
            ]
          ],
          [
            "note",
            [
              "var",
              "Nốt"
            ],
            0.25
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Đảo"
              ],
              0
            ],
            [
              [
                "set",
                "Đầu",
                [
                  "var",
                  "Nốt"
                ]
              ]
            ]
          ],
          [
            "set",
            "Đuôi",
            [
              "var",
              "Nốt"
            ]
          ],
          [
            "add",
            "Đảo",
            1
          ],
          [
            "add",
            "Chỗ",
            -1
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Đầu"
          ],
          72
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Đuôi"
              ],
              60
            ],
            [
              [
                "say",
                "Câu đảo"
              ],
              [
                "send",
                "Hót"
              ]
            ],
            [
              [
                "say",
                "Sai đuôi"
              ]
            ]
          ]
        ],
        [
          [
            "say",
            "Sai đầu"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        80,
        40
      ]
    ],
    [
      1,
      [
        "receive",
        "Hót"
      ],
      [
        "say",
        "Hót ngược"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -150,
        80
      ]
    ],
    [
      2,
      [
        "receive",
        "Hót"
      ],
      [
        "set",
        "Số",
        [
          "var",
          "Đảo"
        ]
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Giữ",
        0
      ],
      [
        "wear",
        "Một"
      ],
      [
        "go",
        20,
        -40
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "either",
                [
                  "pressed"
                ],
                [
                  [
                    "go",
                    [
                      "mx"
                    ],
                    [
                      "my"
                    ]
                  ],
                  [
                    "set",
                    "Giữ",
                    1
                  ]
                ],
                [
                  [
                    "if",
                    [
                      "=",
                      [
                        "var",
                        "Giữ"
                      ],
                      1
                    ],
                    [
                      [
                        "set",
                        "Khóa",
                        1
                      ],
                      [
                        "either",
                        [
                          ">",
                          [
                            "pos"
                          ],
                          0
                        ],
                        [
                          [
                            "say",
                            "Chưa kéo"
                          ]
                        ],
                        [
                          [
                            "either",
                            [
                              ">",
                              [
                                "pos"
                              ],
                              -60
                            ],
                            [
                              [
                                "set",
                                "Lần",
                                2
                              ],
                              [
                                "send",
                                "Lùi"
                              ]
                            ],
                            [
                              [
                                "set",
                                "Lần",
                                4
                              ],
                              [
                                "send",
                                "Lùi"
                              ]
                            ]
                          ]
                        ]
                      ]
                    ]
                  ]
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Hót"
      ],
      [
        "wear",
        "Hai"
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Chỗ",
    "Đảo",
    "Nốt",
    "Đầu",
    "Đuôi",
    "Số",
    "Lần",
    "Giữ"
  ],
  "lists": {
    "Dãy": [
      60,
      64,
      67,
      72
    ]
  },
  "hiddenVars": [
    "Khóa",
    "Lần",
    "Giữ"
  ],
  "bugs": [
    {
      "path": [
        1,
        4,
        2,
        5
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Chỗ",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Đầu": 72,
    "Đuôi": 60,
    "Đảo": 4,
    "Số": 4,
    "Lần": 4,
    "notes": 4,
    "say": "Hót ngược",
    "tempo": 108,
    "list": "60,64,67,72",
    "Khóa": 1
  },
  "hint": "Đứng yên chỗ đọc:Đổi bước lùi từ trừ 1 thành cộng 0.",
  "positions": [
    [
      -50,
      10
    ],
    [
      80,
      40
    ],
    [
      -150,
      80
    ],
    [
      20,
      -40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    70
  ],
  "layers": [
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 3,
    "taps": 1,
    "guide": "Kéo Sách sang trái. Kéo xa thì đọc đủ bốn nốt từ cuối về đầu và chim hót. Kéo ngắn thì sai đuôi. Kéo sang phải thì chưa tính.",
    "call": "Chim hót câu đảo ngược",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            20,
            -40
          ],
          [
            -20,
            -40
          ],
          [
            -100,
            -40
          ]
        ],
        "expect": {
          "Đầu": 72,
          "Đuôi": 60,
          "Đảo": 4,
          "Số": 4,
          "Lần": 4,
          "notes": 4,
          "say": "Hót ngược",
          "tempo": 108,
          "list": "60,64,67,72",
          "Khóa": 1
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            20,
            -40
          ],
          [
            0,
            -40
          ],
          [
            -40,
            -40
          ]
        ],
        "expect": {
          "Đầu": 72,
          "Đuôi": 67,
          "Đảo": 2,
          "Số": 0,
          "Lần": 2,
          "notes": 2,
          "say": "Sai đuôi",
          "tempo": 108,
          "list": "60,64,67,72",
          "Khóa": 1
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            20,
            -40
          ],
          [
            40,
            -40
          ],
          [
            80,
            -40
          ]
        ],
        "expect": {
          "Đầu": 0,
          "Đuôi": 0,
          "Đảo": 0,
          "Số": 0,
          "Lần": 0,
          "notes": 0,
          "say": "Chưa kéo",
          "Khóa": 1,
          "list": "60,64,67,72"
        }
      }
    ]
  },
  "dense": true,
  "music": true
});

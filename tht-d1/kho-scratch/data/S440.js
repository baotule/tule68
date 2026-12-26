makeLesson("S440", {
  "scripts": [
    [
      4,
      [
        "flag"
      ],
      [
        "set",
        "Bướm",
        1
      ],
      [
        "set",
        "Ếch",
        1
      ],
      [
        "set",
        "Mốc",
        1
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "set",
        "Sai",
        0
      ],
      [
        "set",
        "Giống",
        0
      ],
      [
        "set",
        "Khác",
        0
      ],
      [
        "set",
        "Pha",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      2,
      [
        "receive",
        "Mới"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      3,
      [
        "receive",
        "Mới"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Bướm",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Bướm"
            ],
            4
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Ếch",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Ếch"
            ],
            4
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "if",
        [
          "<",
          [
            "var",
            "Mốc"
          ],
          5
        ],
        [
          [
            "either",
            [
              "và",
              [
                "=",
                [
                  "var",
                  "Bướm"
                ],
                [
                  "var",
                  "Mốc"
                ]
              ],
              [
                "=",
                [
                  "var",
                  "Ếch"
                ],
                [
                  "var",
                  "Mốc"
                ]
              ]
            ],
            [
              [
                "add",
                "Đúng",
                1
              ],
              [
                "either",
                [
                  "=",
                  [
                    "item",
                    [
                      "var",
                      "Mốc"
                    ],
                    "B"
                  ],
                  [
                    "item",
                    [
                      "var",
                      "Mốc"
                    ],
                    "F"
                  ]
                ],
                [
                  [
                    "add",
                    "Giống",
                    1
                  ]
                ],
                [
                  [
                    "add",
                    "Khác",
                    1
                  ]
                ]
              ],
              [
                "push",
                [
                  "join",
                  [
                    "item",
                    [
                      "var",
                      "Mốc"
                    ],
                    "B"
                  ],
                  [
                    "join",
                    " / ",
                    [
                      "item",
                      [
                        "var",
                        "Mốc"
                      ],
                      "F"
                    ]
                  ]
                ],
                "Dãy"
              ],
              [
                "set",
                "Pha",
                [
                  "var",
                  "Mốc"
                ]
              ],
              [
                "add",
                "Mốc",
                1
              ],
              [
                "send",
                "Lớn"
              ]
            ],
            [
              [
                "add",
                "Sai",
                1
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Lớn"
      ],
      [
        "effect",
        "brightness",
        [
          "×",
          8,
          [
            "var",
            "Pha"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Lớn"
      ],
      [
        "effect",
        "brightness",
        [
          "×",
          8,
          [
            "var",
            "Pha"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Bướm",
    "Ếch",
    "Mốc",
    "Đúng",
    "Sai",
    "Giống",
    "Khác",
    "Pha"
  ],
  "lists": {
    "B": [
      "Trứng",
      "Sâu",
      "Nhộng",
      "Bướm"
    ],
    "F": [
      "Trứng",
      "Nòng nọc",
      "Nòng nọc có chân",
      "Ếch"
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Pha",
    "Bướm",
    "Ếch"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        0,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "item",
          [
            "var",
            "Mốc"
          ],
          "B"
        ],
        [
          "item",
          [
            "var",
            "Mốc"
          ],
          "B"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mốc": 5,
    "Đúng": 4,
    "Sai": 0,
    "Giống": 1,
    "Khác": 3,
    "list": "Trứng / Trứng,Sâu / Nòng nọc,Nhộng / Nòng nọc có chân,Bướm / Ếch"
  },
  "hint": "So thêm:Thêm nhận xét con non ăn gì và nơi sống.",
  "positions": [
    [
      -170,
      -105
    ],
    [
      170,
      -105
    ],
    [
      -144,
      0
    ],
    [
      -24,
      0
    ],
    [
      0,
      -113
    ]
  ],
  "upright": true,
  "sizes": [
    26,
    26,
    88,
    88,
    95
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm hai thẻ vòng đời để chọn giai đoạn (1 trứng, 2 con non, 3 thay đổi, 4 trưởng thành). Ghép từ mốc 1 đến 4, bấm So để kiểm; sai không tiến. Bướm và Ếch sáng dần theo mốc vừa ghép; bảng ghi tên. Cả hai có giai đoạn cùng tên Trứng (không phải cùng hình dạng), sau đó tên giai đoạn khác; quan sát Nhộng so với Nòng nọc có chân.",
    "call": "Khoanh điểm giống và khác lúc con non thay đổi",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Mốc": 5,
          "Đúng": 4,
          "Sai": 0,
          "Giống": 1,
          "Khác": 3,
          "list": "Trứng / Trứng,Sâu / Nòng nọc,Nhộng / Nòng nọc có chân,Bướm / Ếch"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Mốc": 1,
          "Sai": 1,
          "Đúng": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Mốc": 2,
          "Đúng": 1,
          "Sai": 1,
          "Giống": 1,
          "Khác": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 2
          },
          {
            "actor": 3
          },
          {
            "actor": 4
          }
        ],
        "expect": {
          "Mốc": 3,
          "Đúng": 2,
          "Giống": 1,
          "Khác": 1,
          "thirdWear": 2,
          "fourthWear": 2
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      302,
      71,
      170,
      160
    ]
  },
  "varPositions": {
    "Mốc": [
      6,
      6
    ],
    "Đúng": [
      145,
      6
    ],
    "Sai": [
      285,
      6
    ],
    "Giống": [
      6,
      34
    ],
    "Khác": [
      145,
      34
    ]
  },
  "printCompact": true
});

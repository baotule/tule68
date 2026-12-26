makeLesson("S149", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Gốc",
        1
      ],
      [
        "set",
        "Bước",
        2
      ],
      [
        "set",
        "Dịch",
        0
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Gốc",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Gốc"
            ],
            3
          ]
        ]
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Bước",
        [
          "-",
          5,
          [
            "var",
            "Bước"
          ]
        ]
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Dịch",
        [
          "-",
          2,
          [
            "var",
            "Dịch"
          ]
        ]
      ],
      [
        "send",
        "Vẽ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Vẽ"
      ],
      [
        "wipe",
        "GốcL"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "i",
        0
      ],
      [
        "repeat",
        3,
        [
          [
            "push",
            [
              "+",
              [
                "var",
                "Gốc"
              ],
              [
                "×",
                [
                  "var",
                  "i"
                ],
                [
                  "var",
                  "Bước"
                ]
              ]
            ],
            "GốcL"
          ],
          [
            "push",
            [
              "+",
              [
                "+",
                [
                  "var",
                  "Gốc"
                ],
                [
                  "×",
                  [
                    "var",
                    "i"
                  ],
                  [
                    "var",
                    "Bước"
                  ]
                ]
              ],
              [
                "var",
                "Dịch"
              ]
            ],
            "Dãy"
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "set",
        "N1",
        [
          "item",
          1,
          "Dãy"
        ]
      ],
      [
        "set",
        "N2",
        [
          "item",
          2,
          "Dãy"
        ]
      ],
      [
        "set",
        "N3",
        [
          "item",
          3,
          "Dãy"
        ]
      ],
      [
        "set",
        "Khoảng 1",
        [
          "-",
          [
            "var",
            "N2"
          ],
          [
            "var",
            "N1"
          ]
        ]
      ],
      [
        "set",
        "Khoảng 2",
        [
          "-",
          [
            "var",
            "N3"
          ],
          [
            "var",
            "N2"
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Khoảng 1"
          ],
          [
            "var",
            "Khoảng 2"
          ]
        ],
        [
          [
            "set",
            "Đều",
            "Có"
          ]
        ],
        [
          [
            "set",
            "Đều",
            "Không"
          ]
        ]
      ],
      [
        "go",
        -95,
        [
          "+",
          -58,
          [
            "×",
            18,
            [
              "var",
              "N1"
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "N1"
        ]
      ],
      [
        "send",
        "Hiện"
      ]
    ],
    [
      3,
      [
        "receive",
        "Hiện"
      ],
      [
        "go",
        0,
        [
          "+",
          -58,
          [
            "×",
            18,
            [
              "var",
              "N2"
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "N2"
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Hiện"
      ],
      [
        "go",
        95,
        [
          "+",
          -58,
          [
            "×",
            18,
            [
              "var",
              "N3"
            ]
          ]
        ]
      ],
      [
        "say",
        [
          "var",
          "N3"
        ]
      ]
    ]
  ],
  "vars": [
    "Gốc",
    "Bước",
    "Dịch",
    "N1",
    "N2",
    "N3",
    "Khoảng 1",
    "Khoảng 2",
    "Đều",
    "i"
  ],
  "lists": {
    "Dãy": [],
    "GốcL": []
  },
  "hiddenVars": [
    "i",
    "N1",
    "N2",
    "N3",
    "Đều"
  ],
  "bugs": [
    {
      "path": [
        4,
        5,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "push",
        [
          "+",
          [
            "var",
            "Gốc"
          ],
          [
            "×",
            [
              "var",
              "i"
            ],
            [
              "var",
              "Bước"
            ]
          ]
        ],
        "Dãy"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Gốc": 1,
    "Bước": 3,
    "Dịch": 2,
    "N1": 3,
    "N2": 6,
    "N3": 9,
    "Khoảng 1": 3,
    "Khoảng 2": 3,
    "Đều": "Có",
    "list": "3,6,9",
    "y": -4,
    "fourthY": 50,
    "fifthY": 104
  },
  "hint": "Dịch xuống:Thêm trạng thái Dịch=-2 và kiểm khoảng cách.",
  "positions": [
    [
      -95,
      -40
    ],
    [
      175,
      -125
    ],
    [
      -165,
      -125
    ],
    [
      0,
      -4
    ],
    [
      95,
      32
    ]
  ],
  "upright": true,
  "sizes": [
    33,
    27,
    28,
    33,
    33
  ],
  "layers": [
    4,
    3,
    3,
    4,
    4
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Nốt trái để chọn gốc 1/2/3. Bấm Thẻ số đổi khoảng cách 2/3 giữa các nốt. Ba nốt được dựng bằng các số Gốc, Gốc+Bước, Gốc+2×Bước; bấm Bạn nhỏ chuyển cả nhóm lên 2 đơn vị hoặc về gốc. Hai danh sách gốc và đã dịch giúp đối chiếu khoảng cách. Đây là biểu diễn số bằng vị trí, không phát nhạc.",
    "call": "Hai bộ số trực quan giữ nguyên khoảng cách",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Gốc": 1,
          "Bước": 3,
          "Dịch": 2,
          "N1": 3,
          "N2": 6,
          "N3": 9,
          "Khoảng 1": 3,
          "Khoảng 2": 3,
          "Đều": "Có",
          "list": "3,6,9",
          "y": -4,
          "fourthY": 50,
          "fifthY": 104
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Gốc": 3,
          "Bước": 2,
          "Dịch": 2,
          "N1": 5,
          "N2": 7,
          "N3": 9,
          "list": "5,7,9",
          "y": 32,
          "fourthY": 68,
          "fifthY": 104
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Gốc": 1,
          "Bước": 3,
          "Dịch": 0,
          "N1": 1,
          "N2": 4,
          "N3": 7,
          "list": "1,4,7",
          "y": -40,
          "fourthY": 14,
          "fifthY": 68
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      6,
      6,
      108,
      100
    ],
    "GốcL": [
      6,
      112,
      108,
      100
    ]
  },
  "varPositions": {
    "Gốc": [
      153,
      6
    ],
    "Bước": [
      265,
      6
    ],
    "Dịch": [
      370,
      6
    ],
    "Khoảng 1": [
      145,
      34
    ],
    "Khoảng 2": [
      265,
      34
    ]
  },
  "printCompact": true
});

makeLesson("S227", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      1,
      [
        "receive",
        "Mới"
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "set",
        "Nhỏ",
        8
      ],
      [
        "set",
        "Lớn",
        1
      ],
      [
        "set",
        "Giữa",
        ""
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -125,
        20
      ],
      [
        "wear",
        "Một"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        0,
        20
      ],
      [
        "wear",
        "Hai"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        125,
        20
      ],
      [
        "wear",
        "Ba"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Giữa"
          ],
          ""
        ],
        [
          [
            "set",
            "Chọn",
            [
              "item",
              [
                "+",
                2,
                [
                  "round",
                  [
                    "/",
                    [
                      "pos"
                    ],
                    125
                  ]
                ]
              ],
              "Giá"
            ]
          ],
          [
            "push",
            [
              "var",
              "Chọn"
            ],
            "Dãy"
          ],
          [
            "if",
            [
              "<",
              [
                "var",
                "Chọn"
              ],
              [
                "var",
                "Nhỏ"
              ]
            ],
            [
              [
                "set",
                "Nhỏ",
                [
                  "var",
                  "Chọn"
                ]
              ]
            ]
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Chọn"
              ],
              [
                "var",
                "Lớn"
              ]
            ],
            [
              [
                "set",
                "Lớn",
                [
                  "var",
                  "Chọn"
                ]
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "length",
                "Dãy"
              ],
              3
            ],
            [
              [
                "send",
                "Loại"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Loại"
      ],
      [
        "del",
        [
          "itemnum",
          [
            "var",
            "Nhỏ"
          ],
          "Dãy"
        ],
        "Dãy"
      ],
      [
        "del",
        [
          "itemnum",
          [
            "var",
            "Lớn"
          ],
          "Dãy"
        ],
        "Dãy"
      ],
      [
        "set",
        "Giữa",
        [
          "item",
          1,
          "Dãy"
        ]
      ]
    ]
  ],
  "vars": [
    "Chọn",
    "Nhỏ",
    "Lớn",
    "Giữa"
  ],
  "lists": {
    "Giá": [
      2,
      4,
      7
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Chọn",
    "Nhỏ",
    "Lớn"
  ],
  "bugs": [
    {
      "path": [
        5,
        3
      ],
      "kind": "variable",
      "wrong": [
        "del",
        1,
        "Dãy"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giữa": 4,
    "list": "4",
    "cards": "-125:1,0:2,125:3"
  },
  "hint": "Bộ khác:Thử thêm một giá trị mới.",
  "positions": [
    [
      -165,
      -105
    ],
    [
      160,
      -105
    ],
    [
      -125,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    29,
    28,
    92
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm ba số bất kỳ trong bộ 2,4,7 (cho phép chọn lại cùng số). Dãy ghi từng số. Sau số thứ ba, tự bỏ đúng một lần số nhỏ nhất và một lần số lớn nhất; Cáo ghi thẻ còn giữa vào biến Giữa. Bấm Thẻ số ở góc trái để chọn bộ mới.",
    "call": "Giữ thẻ ở giữa kể cả khi bằng nhau",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              20
            ],
            "name": "Bộ số"
          },
          {
            "point": [
              -125,
              20
            ],
            "name": "Bộ số"
          },
          {
            "point": [
              125,
              20
            ],
            "name": "Bộ số"
          }
        ],
        "expect": {
          "Giữa": 4,
          "list": "4",
          "cards": "-125:1,0:2,125:3"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              0,
              20
            ],
            "name": "Bộ số"
          },
          {
            "point": [
              0,
              20
            ],
            "name": "Bộ số"
          },
          {
            "point": [
              125,
              20
            ],
            "name": "Bộ số"
          }
        ],
        "expect": {
          "Giữa": 4,
          "list": "4"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -125,
              20
            ],
            "name": "Bộ số"
          },
          {
            "point": [
              -125,
              20
            ],
            "name": "Bộ số"
          },
          {
            "point": [
              -125,
              20
            ],
            "name": "Bộ số"
          }
        ],
        "expect": {
          "Giữa": 2,
          "list": "2"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              125,
              20
            ],
            "name": "Bộ số"
          },
          {
            "actor": 0
          },
          {
            "point": [
              -125,
              20
            ],
            "name": "Bộ số"
          }
        ],
        "expect": {
          "Giữa": "",
          "list": "2"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      178,
      8,
      124,
      116
    ]
  },
  "printCompact": true
});

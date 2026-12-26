makeLesson("S238", {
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
      2,
      [
        "click"
      ],
      [
        "send",
        "Mới"
      ]
    ],
    [
      0,
      [
        "receive",
        "Mới"
      ],
      [
        "set",
        "Kỷ lục",
        0
      ],
      [
        "set",
        "Đã ghé",
        0
      ],
      [
        "set",
        "Mật",
        0
      ],
      [
        "wipe",
        "Ghé"
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        -150,
        25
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
        -50,
        25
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
        50,
        25
      ],
      [
        "wear",
        "Ba"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        150,
        25
      ],
      [
        "wear",
        "Bốn"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "i",
        [
          "+",
          1,
          [
            "round",
            [
              "/",
              [
                "+",
                [
                  "pos"
                ],
                150
              ],
              100
            ]
          ]
        ]
      ],
      [
        "set",
        "Tên",
        [
          "item",
          [
            "var",
            "i"
          ],
          "TênL"
        ]
      ],
      [
        "set",
        "Mật",
        [
          "item",
          [
            "var",
            "i"
          ],
          "MậtL"
        ]
      ],
      [
        "if",
        [
          "not",
          [
            "contains",
            [
              "var",
              "Tên"
            ],
            "Ghé"
          ]
        ],
        [
          [
            "push",
            [
              "var",
              "Tên"
            ],
            "Ghé"
          ],
          [
            "add",
            "Đã ghé",
            1
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Mật"
              ],
              [
                "var",
                "Kỷ lục"
              ]
            ],
            [
              [
                "set",
                "Kỷ lục",
                [
                  "var",
                  "Mật"
                ]
              ],
              [
                "wipe",
                "Dãy"
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Mật"
              ],
              [
                "var",
                "Kỷ lục"
              ]
            ],
            [
              [
                "push",
                [
                  "var",
                  "Tên"
                ],
                "Dãy"
              ]
            ]
          ],
          [
            "send",
            "Dấu"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Dấu"
      ],
      [
        "either",
        [
          "contains",
          [
            "item",
            [
              "+",
              1,
              [
                "round",
                [
                  "/",
                  [
                    "+",
                    [
                      "pos"
                    ],
                    150
                  ],
                  100
                ]
              ]
            ],
            "TênL"
          ],
          "Dãy"
        ],
        [
          [
            "effect",
            "color",
            75
          ],
          [
            "size",
            100
          ]
        ],
        [
          [
            "effect",
            "color",
            0
          ],
          [
            "size",
            84
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Mới"
      ],
      [
        "effect",
        "color",
        0
      ],
      [
        "size",
        84
      ]
    ],
    [
      1,
      [
        "receive",
        "Dấu"
      ],
      [
        "say",
        [
          "join",
          "Kỷ lục: ",
          [
            "var",
            "Kỷ lục"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Kỷ lục",
    "Đã ghé",
    "i",
    "Mật",
    "Tên"
  ],
  "lists": {
    "MậtL": [
      3,
      7,
      7,
      4
    ],
    "TênL": [
      "A",
      "B",
      "C",
      "D"
    ],
    "Ghé": [],
    "Dãy": []
  },
  "hiddenVars": [
    "i",
    "Tên"
  ],
  "bugs": [
    {
      "path": [
        4,
        5,
        2,
        3,
        1
      ],
      "kind": "condition",
      "wrong": [
        "<",
        [
          "var",
          "Mật"
        ],
        [
          "var",
          "Kỷ lục"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Kỷ lục": 7,
    "Đã ghé": 4,
    "list": "B,C",
    "flowerCount": 4,
    "markedFlowers": "-50,50"
  },
  "hint": "Thêm hoa:Thử số mật khác và thêm một bông.",
  "positions": [
    [
      -165,
      -120
    ],
    [
      155,
      -120
    ],
    [
      0,
      -120
    ],
    [
      -150,
      25
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    27,
    29,
    84
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bốn hoa A,B,C,D. Bấm từng hoa để đọc lượng mật; mỗi hoa chỉ tính một lần. Giữ kỷ lục lớn nhất và danh sách mọi hoa cùng kỷ lục. Hoa dẫn đầu đổi màu, nếu có hoa nhiều mật hơn thì bỏ dấu cũ. Thẻ số làm lại.",
    "call": "Đánh dấu mọi bông nhiều mật nhất",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -150,
              25
            ],
            "name": "Hoa"
          },
          {
            "point": [
              -50,
              25
            ],
            "name": "Hoa"
          },
          {
            "point": [
              50,
              25
            ],
            "name": "Hoa"
          },
          {
            "point": [
              150,
              25
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Kỷ lục": 7,
          "Đã ghé": 4,
          "list": "B,C",
          "flowerCount": 4,
          "markedFlowers": "-50,50"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              150,
              25
            ],
            "name": "Hoa"
          },
          {
            "point": [
              -150,
              25
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Kỷ lục": 4,
          "Đã ghé": 2,
          "list": "D",
          "markedFlowers": "150"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              50,
              25
            ],
            "name": "Hoa"
          },
          {
            "point": [
              -50,
              25
            ],
            "name": "Hoa"
          },
          {
            "point": [
              50,
              25
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Kỷ lục": 7,
          "Đã ghé": 2,
          "list": "C,B",
          "markedFlowers": "-50,50"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -50,
              25
            ],
            "name": "Hoa"
          },
          {
            "actor": 2
          },
          {
            "point": [
              -150,
              25
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Kỷ lục": 3,
          "Đã ghé": 1,
          "list": "A",
          "markedFlowers": "-150"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      315,
      8,
      155,
      95
    ]
  },
  "printCompact": true
});

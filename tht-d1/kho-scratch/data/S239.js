makeLesson("S239", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Giờ",
        7
      ],
      [
        "set",
        "Thường",
        0
      ],
      [
        "set",
        "Giảm",
        0
      ],
      [
        "set",
        "Tiền",
        0
      ],
      [
        "wipe",
        "Dãy"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Thường",
        0
      ],
      [
        "set",
        "Giảm",
        0
      ],
      [
        "set",
        "Tiền",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "send",
        "Báo"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Giờ",
        [
          "+",
          7,
          [
            "mod",
            [
              "-",
              [
                "var",
                "Giờ"
              ],
              6
            ],
            5
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Giờ ",
          [
            "var",
            "Giờ"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "either",
        [
          "và",
          [
            "not",
            [
              "<",
              [
                "var",
                "Giờ"
              ],
              8
            ]
          ],
          [
            "not",
            [
              ">",
              [
                "var",
                "Giờ"
              ],
              10
            ]
          ]
        ],
        [
          [
            "set",
            "Giá",
            7
          ],
          [
            "add",
            "Giảm",
            1
          ]
        ],
        [
          [
            "set",
            "Giá",
            10
          ],
          [
            "add",
            "Thường",
            1
          ]
        ]
      ],
      [
        "add",
        "Tiền",
        [
          "var",
          "Giá"
        ]
      ],
      [
        "push",
        [
          "join",
          [
            "join",
            [
              "var",
              "Giờ"
            ],
            " giờ / "
          ],
          [
            "var",
            "Giá"
          ]
        ],
        "Dãy"
      ],
      [
        "send",
        "Báo"
      ]
    ],
    [
      1,
      [
        "receive",
        "Báo"
      ],
      [
        "say",
        [
          "join",
          [
            "join",
            "Vé ",
            [
              "+",
              [
                "var",
                "Thường"
              ],
              [
                "var",
                "Giảm"
              ]
            ]
          ],
          [
            "join",
            " / Tổng ",
            [
              "var",
              "Tiền"
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ",
    "Thường",
    "Giảm",
    "Tiền",
    "Giá"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Giá"
  ],
  "bugs": [
    {
      "path": [
        3,
        2,
        1,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "var",
          "Giờ"
        ],
        8
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 10,
    "Thường": 0,
    "Giảm": 2,
    "Tiền": 14,
    "list": "8 giờ / 7,10 giờ / 7"
  },
  "hint": "Khoảng mới:Thử ưu đãi 9 tới hết 12 giờ.",
  "positions": [
    [
      -65,
      30
    ],
    [
      -155,
      -90
    ],
    [
      0,
      -115
    ],
    [
      150,
      -45
    ]
  ],
  "upright": true,
  "sizes": [
    35,
    28,
    26,
    85
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Vé thường 10 nghìn, giảm còn 7 nghìn từ đúng 8 giờ tới hết 10 giờ. Bấm Đồng hồ chọn 7,8,9,10,11. Bấm Vé A mua một vé, lưu giờ/giá. Rô-bốt đặt lại sổ; đếm riêng vé thường và giảm. Bạn nhỏ báo tổng tiền.",
    "call": "Tách số vé thường và vé giảm",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Giờ": 10,
          "Thường": 0,
          "Giảm": 2,
          "Tiền": 14,
          "list": "8 giờ / 7,10 giờ / 7"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Giờ": 11,
          "Thường": 2,
          "Giảm": 0,
          "Tiền": 20,
          "list": "7 giờ / 10,11 giờ / 10"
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
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 3
          }
        ],
        "expect": {
          "Giờ": 9,
          "Giảm": 3,
          "Thường": 0,
          "Tiền": 21,
          "list": "9 giờ / 7,9 giờ / 7,9 giờ / 7"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Thường": 0,
          "Giảm": 0,
          "Tiền": 0,
          "list": ""
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      318,
      5,
      155,
      140
    ]
  },
  "printCompact": true
});

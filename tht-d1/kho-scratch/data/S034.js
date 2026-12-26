makeLesson("S034", {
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
        "Cấm",
        0
      ],
      [
        "set",
        "Gần",
        0
      ],
      [
        "set",
        "Đi",
        0
      ],
      [
        "set",
        "Vòng",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "go",
        -80,
        -20
      ],
      [
        "say",
        "Chặn phố"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Cấm",
        4
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Cấm",
        7
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "set",
        "Cấm",
        10
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Cấm"
          ],
          0
        ],
        [
          [
            "say",
            "Chọn phố"
          ]
        ],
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
                "set",
                "Khóa",
                1
              ],
              [
                "send",
                "Vòng"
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
        "Vòng"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        4,
        [
          [
            "set",
            "Ô",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Ngã"
            ]
          ],
          [
            "add",
            "i",
            1
          ],
          [
            "either",
            [
              "<",
              [
                "var",
                "Ô"
              ],
              [
                "var",
                "Cấm"
              ]
            ],
            [
              [
                "set",
                "Gần",
                [
                  "var",
                  "Ô"
                ]
              ],
              [
                "add",
                "Đi",
                1
              ]
            ],
            [
              [
                "add",
                "Vòng",
                1
              ]
            ]
          ]
        ]
      ],
      [
        "push",
        [
          "var",
          "Cấm"
        ],
        "Dãy"
      ],
      [
        "go",
        [
          "-",
          [
            "×",
            [
              "var",
              "Cấm"
            ],
            20
          ],
          80
        ],
        -20
      ],
      [
        "glide",
        0.25,
        [
          "-",
          [
            "×",
            [
              "var",
              "Gần"
            ],
            20
          ],
          80
        ],
        -20
      ],
      [
        "send",
        "Đánh"
      ],
      [
        "glide",
        0.25,
        [
          "pos"
        ],
        40
      ],
      [
        "glide",
        0.25,
        140,
        40
      ],
      [
        "glide",
        0.25,
        140,
        -20
      ],
      [
        "say",
        [
          "join",
          "Lùi ",
          [
            "var",
            "Gần"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Đánh"
      ],
      [
        "go",
        [
          "-",
          [
            "×",
            [
              "var",
              "Gần"
            ],
            20
          ],
          80
        ],
        20
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "go",
        20,
        20
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Cấm",
    "Gần",
    "Đi",
    "Vòng",
    "i",
    "Ô"
  ],
  "lists": {
    "Dãy": [],
    "Ngã": [
      2,
      5,
      8,
      11
    ]
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "Ô"
  ],
  "bugs": [
    {
      "path": [
        5,
        3,
        2,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        ">",
        [
          "var",
          "Ô"
        ],
        [
          "var",
          "Cấm"
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 1,
    "Cấm": 4,
    "Gần": 2,
    "Đi": 1,
    "Vòng": 3,
    "list": "4",
    "say": "Lùi 2",
    "x": 140,
    "y": -20
  },
  "hint": "Sai ngã gần:Đảo điều kiện Ô nhỏ hơn Cấm.",
  "positions": [
    [
      -80,
      -20
    ],
    [
      40,
      105
    ],
    [
      -140,
      60
    ],
    [
      20,
      20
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
    "target": 0,
    "taps": 1,
    "guide": "Bấm Rô-bốt, Thẻ số hoặc Mốc vàng để chặn phố 4, 7 hoặc 10; bấm Xe nhỏ. Xe tới chỗ cấm, lùi tới ngã cuối còn mở, đi vòng phía trên rồi tới đích. Chưa chọn phố thì xe nhắc.",
    "call": "Đánh dấu đoạn đường tránh",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Cấm": 4,
          "Gần": 2,
          "Đi": 1,
          "Vòng": 3,
          "list": "4",
          "say": "Lùi 2",
          "x": 140,
          "y": -20
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Cấm": 7,
          "Gần": 5,
          "Đi": 2,
          "Vòng": 2,
          "list": "7",
          "say": "Lùi 5",
          "x": 140,
          "y": -20
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 1,
          "Cấm": 10,
          "Gần": 8,
          "Đi": 3,
          "Vòng": 1,
          "list": "10",
          "say": "Lùi 8",
          "x": 140,
          "y": -20
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 0,
          "Cấm": 0,
          "Gần": 0,
          "say": "Chọn phố",
          "x": -80
        }
      }
    ]
  }
});

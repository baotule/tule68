makeLesson("S283", {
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
        "Khô",
        30
      ],
      [
        "set",
        "Ướt",
        70
      ],
      [
        "set",
        "Héo",
        0
      ],
      [
        "set",
        "Xanh",
        0
      ],
      [
        "set",
        "Mưa",
        0
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "wear",
        "Một"
      ],
      [
        "say",
        "Chỉnh độ ẩm"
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
            "length",
            "Dãy"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chỉnh"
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
                "Tưới"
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
        "Tưới"
      ],
      [
        "set",
        "i",
        1
      ],
      [
        "repeat",
        [
          "length",
          "Dãy"
        ],
        [
          [
            "set",
            "Ẩm",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Dãy"
            ]
          ],
          [
            "either",
            [
              "<",
              [
                "var",
                "Ẩm"
              ],
              [
                "var",
                "Khô"
              ]
            ],
            [
              [
                "wear",
                "Ba"
              ],
              [
                "add",
                "Héo",
                1
              ]
            ],
            [
              [
                "either",
                [
                  ">",
                  [
                    "var",
                    "Ẩm"
                  ],
                  [
                    "var",
                    "Ướt"
                  ]
                ],
                [
                  [
                    "wear",
                    "Hai"
                  ],
                  [
                    "add",
                    "Mưa",
                    1
                  ]
                ],
                [
                  [
                    "wear",
                    "Một"
                  ],
                  [
                    "add",
                    "Xanh",
                    1
                  ]
                ]
              ]
            ]
          ],
          [
            "add",
            "i",
            1
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Xanh"
          ],
          2
        ],
        [
          [
            "send",
            "Xanh"
          ]
        ],
        [
          [
            "say",
            "Chưa lại"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Xanh"
      ],
      [
        "say",
        [
          "join",
          "Héo ",
          [
            "var",
            "Héo"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "receive",
        "Xanh"
      ],
      [
        "set",
        "Số",
        [
          "var",
          "Héo"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Xanh"
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      3,
      [
        "click"
      ],
      [
        "push",
        20,
        "Dãy"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "push",
        50,
        "Dãy"
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Khô",
    "Ướt",
    "Héo",
    "Xanh",
    "Mưa",
    "Ẩm",
    "i",
    "Số"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa",
    "i"
  ],
  "bugs": [
    {
      "path": [
        0,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Khô",
        60
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -20,
    "y": -10,
    "startX": -20,
    "Khô": 30,
    "Ướt": 70,
    "Héo": 2,
    "Xanh": 2,
    "Mưa": 0,
    "Ẩm": 50,
    "Số": 2,
    "wear": 1,
    "Khóa": 1,
    "say": "Héo 2",
    "list": "20,20,50,50"
  },
  "hint": "Khô từ 60:Đổi Khô từ 30 thành 60.",
  "positions": [
    [
      -20,
      -10
    ],
    [
      120,
      40
    ],
    [
      150,
      -70
    ],
    [
      40,
      50
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    55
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
    "guide": "Bấm Giọt nước để thêm ẩm 20, bấm Thẻ số để thêm ẩm 50, rồi bấm Mầm cây. Hai giọt và hai thẻ thì héo 2. Một giọt một thẻ thì chưa lại. Chưa chỉnh thì mầm nhắc.",
    "call": "Báo số lần lá héo",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "x": -20,
          "y": -10,
          "startX": -20,
          "Khô": 30,
          "Ướt": 70,
          "Héo": 2,
          "Xanh": 2,
          "Mưa": 0,
          "Ẩm": 50,
          "Số": 2,
          "wear": 1,
          "Khóa": 1,
          "say": "Héo 2",
          "list": "20,20,50,50"
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "x": -20,
          "y": -10,
          "startX": -20,
          "Héo": 1,
          "Xanh": 1,
          "Mưa": 0,
          "Ẩm": 50,
          "Số": 0,
          "wear": 1,
          "Khóa": 1,
          "say": "Chưa lại",
          "list": "20,50"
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
          "x": -20,
          "y": -10,
          "startX": -20,
          "Héo": 0,
          "Xanh": 0,
          "Mưa": 0,
          "Số": 0,
          "wear": 1,
          "Khóa": 0,
          "say": "Chưa chỉnh",
          "list": ""
        }
      }
    ]
  },
  "printBreak": {
    "2": 3
  },
  "dense": true
});

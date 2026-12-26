makeLesson("S293", {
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
        "Chế",
        -1
      ],
      [
        "set",
        "Sáng",
        0
      ],
      [
        "set",
        "Cuối",
        0
      ],
      [
        "set",
        "Giờ",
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
        "Chọn chế độ"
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
          "<",
          [
            "var",
            "Chế"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chọn"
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
                "Chạy"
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
        "Bảng"
      ],
      [
        "say",
        "Tối và có người"
      ]
    ],
    [
      2,
      [
        "receive",
        "Bảng"
      ],
      [
        "set",
        "Giờ",
        [
          "var",
          "Sáng"
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Bảng"
      ],
      [
        "set",
        "Số",
        [
          "var",
          "Cuối"
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Tắt"
      ],
      [
        "say",
        "Sai chế độ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Chạy"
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
            "T",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Trời"
            ]
          ],
          [
            "set",
            "N",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Người"
            ]
          ],
          [
            "set",
            "H",
            [
              "item",
              [
                "var",
                "i"
              ],
              "Tay"
            ]
          ],
          [
            "set",
            "Lý",
            1
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "N"
              ],
              0
            ],
            [
              [
                "set",
                "Lý",
                2
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "T"
              ],
              0
            ],
            [
              [
                "set",
                "Lý",
                3
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Chế"
              ],
              1
            ],
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "H"
                  ],
                  1
                ],
                [
                  [
                    "set",
                    "Lý",
                    4
                  ]
                ]
              ]
            ]
          ],
          [
            "if",
            [
              "=",
              [
                "var",
                "Lý"
              ],
              1
            ],
            [
              [
                "add",
                "Sáng",
                1
              ]
            ]
          ],
          [
            "set",
            "Cuối",
            [
              "var",
              "Lý"
            ]
          ],
          [
            "push",
            [
              "var",
              "Lý"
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
        "either",
        [
          "=",
          [
            "var",
            "Sáng"
          ],
          2
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "say",
            "Hai lúc"
          ]
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Cuối"
              ],
              1
            ],
            [
              [
                "wear",
                "Hai"
              ],
              [
                "send",
                "Bảng"
              ]
            ],
            [
              [
                "wear",
                "Một"
              ],
              [
                "send",
                "Tắt"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      4,
      [
        "click"
      ],
      [
        "set",
        "Chế",
        1
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Chế",
        0
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Chế",
    "Sáng",
    "Cuối",
    "Lý",
    "i",
    "T",
    "N",
    "H",
    "Giờ",
    "Số"
  ],
  "lists": {
    "Trời": [
      1,
      0,
      1,
      1
    ],
    "Người": [
      1,
      1,
      0,
      1
    ],
    "Tay": [
      1,
      0,
      0,
      0
    ],
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa",
    "i",
    "T",
    "N",
    "H"
  ],
  "bugs": [
    {
      "path": [
        6,
        4,
        3,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Cuối"
        ],
        4
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": -40,
    "y": 30,
    "startX": -40,
    "Chế": 1,
    "Sáng": 1,
    "Cuối": 1,
    "Lý": 1,
    "Giờ": 1,
    "Số": 1,
    "wear": 2,
    "list": "4,3,2,1",
    "Khóa": 1,
    "say": "Tối và có người"
  },
  "hint": "Chốt cuối sai:Đổi mốc cuối từ 1 thành 4.",
  "positions": [
    [
      -40,
      30
    ],
    [
      40,
      -20
    ],
    [
      -80,
      -112
    ],
    [
      140,
      90
    ],
    [
      90,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    36,
    65
  ],
  "layers": [
    5,
    4,
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Công tắc rồi bấm Đèn: chỉ một lúc trời tối, có người và không tắt tay. Bấm Bạn nhỏ rồi bấm Đèn thì bỏ qua tay, có hai lúc. Chưa chọn thì đèn nhắc.",
    "call": "Bảng giải thích lý do đèn đang sáng",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 4
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "x": -40,
          "y": 30,
          "startX": -40,
          "Chế": 1,
          "Sáng": 1,
          "Cuối": 1,
          "Lý": 1,
          "Giờ": 1,
          "Số": 1,
          "wear": 2,
          "list": "4,3,2,1",
          "Khóa": 1,
          "say": "Tối và có người"
        }
      },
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
          "x": -40,
          "y": 30,
          "startX": -40,
          "Chế": 0,
          "Sáng": 2,
          "Cuối": 1,
          "Lý": 1,
          "Giờ": 0,
          "Số": 0,
          "wear": 2,
          "list": "1,3,2,1",
          "Khóa": 1,
          "say": "Hai lúc"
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
          "x": -40,
          "y": 30,
          "startX": -40,
          "Chế": -1,
          "Sáng": 0,
          "Cuối": 0,
          "Giờ": 0,
          "Số": 0,
          "wear": 1,
          "list": "",
          "Khóa": 0,
          "say": "Chưa chọn"
        }
      }
    ]
  },
  "printBreak": {
    "6": 3
  },
  "varPositions": {
    "Chế": [
      6,
      6
    ],
    "Sáng": [
      6,
      34
    ],
    "Cuối": [
      6,
      62
    ],
    "Lý": [
      6,
      90
    ],
    "Giờ": [
      6,
      118
    ],
    "Số": [
      6,
      146
    ]
  }
});
